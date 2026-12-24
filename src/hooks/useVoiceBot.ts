import { useState, useCallback, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useVoiceQuota } from './useVoiceQuota';
import { toast } from 'sonner';
import {
  Room,
  RoomEvent,
  RemoteParticipant,
  RemoteTrack,
  RemoteTrackPublication,
  Participant,
  Track,
  TrackEvent
} from 'livekit-client';

interface AssistantMessage {
  role: 'agent' | 'user';
  text: string;
  timestamp: number;
}

interface UseVoiceBotReturn {
  isCallActive: boolean;
  isSpeaking: boolean;
  isListening: boolean;
  messages: AssistantMessage[];
  startCall: () => Promise<void>;
  endCall: () => void;
  error: string | null;
  isConnected: boolean;
}

export const useVoiceBot = (): UseVoiceBotReturn => {
  const pathname = usePathname();
  const [isCallActive, setIsCallActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const roomRef = useRef<Room | null>(null);
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.example.com';
  const { incrementUsage, hasQuota, getRemainingSeconds, isHydrated } = useVoiceQuota();

  const startCall = useCallback(async () => {
    try {
      if (!isHydrated) {
        throw new Error('Please wait while we verify your session limit...');
      }
      if (!hasQuota()) {
        throw new Error('Daily session limit reached. Please try again in 24 hours.');
      }
      setError(null);

      // 0. Check for secure context and microphone access
      if (typeof window !== 'undefined') {
        const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        if (!window.isSecureContext && !isLocal) {
          throw new Error('Microphone access requires a secure connection (HTTPS). If testing on mobile via IP, please use ngrok or enable "Insecure origins treated as secure" in chrome://flags.');
        }

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('Your browser does not support microphone access or it is blocked.');
        }
      }

      // 1. Fetch token from our local proxy (to avoid CORS)
      const roomName = `room-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      const identity = `user-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      const language = pathname.includes('-sa') ? 'ar' : (pathname.startsWith('/ar-sa') ? 'ar' : 'en');

      const tokenUrl = `/api/voice-token?room=${roomName}&identity=${identity}&language=${language}`;
      const tokenResponse = await fetch(tokenUrl);
      if (!tokenResponse.ok) {
        throw new Error(`Failed to fetch token: ${tokenResponse.statusText}`);
      }
      const data = await tokenResponse.json();
      const token = data.token;
      console.log(`[VoiceBot] Token received for room: ${roomName} (Language: ${language})`);

      // 2. Connect to LiveKit Room
      const room = new Room({
        adaptiveStream: true,
        dynacast: true,
      });
      roomRef.current = room;

      // --- Internal Helper: Setup Participant Listeners ---
      const setupParticipant = (p: Participant) => {
        console.log(`[VoiceBot] Setting up listeners for: ${p.identity} (${p instanceof RemoteParticipant ? 'Remote' : 'Local'})`);

        // Handle transcriptions at the participant level (often more reliable)
        // @ts-ignore - transcription events are newer in some sdk versions
        p.on('transcriptionReceived', (segments: any[]) => {
          const text = segments.map(s => s.text).join(' ').trim();
          if (!text) return;
          console.log(`[VoiceBot] Transcript from ${p.identity}: ${text}`);

          const role = p instanceof RemoteParticipant ? 'agent' : 'user';
          setMessages(prev => {
            const lastMsg = prev[prev.length - 1];
            if (lastMsg && lastMsg.role === role && (Date.now() - lastMsg.timestamp < 3000)) {
              return [...prev.slice(0, -1), { ...lastMsg, text: lastMsg.text + ' ' + text, timestamp: Date.now() }];
            }
            return [...prev, { role, text, timestamp: Date.now() }];
          });
        });
      };

      // Setup event listeners
      room
        .on(RoomEvent.Connected, () => {
          setIsCallActive(true);
          setIsConnected(true);
          console.log('[VoiceBot] Connected to real-time session');
          console.log('[VoiceBot] Participants already in room:', Array.from(room.remoteParticipants.values()).map(p => p.identity));

          // Setup listeners for anyone already there (like the agent)
          room.remoteParticipants.forEach(setupParticipant);
          setupParticipant(room.localParticipant);

          // Important for some browsers to unblock audio
          room.startAudio().then(() => console.log('[VoiceBot] Audio started/unblocked')).catch(err => console.error('[VoiceBot] startAudio failed:', err));
        })
        .on(RoomEvent.ParticipantConnected, (p) => {
          console.log(`[VoiceBot] Participant joined: ${p.identity}`);
          setupParticipant(p);
        })
        .on(RoomEvent.Disconnected, () => {
          setIsCallActive(false);
          setIsConnected(false);
          setIsListening(false);
          setIsSpeaking(false);
          console.log('[VoiceBot] Disconnected from real-time session');
          // Cleanup all audio elements
          document.querySelectorAll('.voice-bot-audio').forEach(el => el.remove());
        })
        .on(RoomEvent.TrackSubscribed, (track: RemoteTrack, publication: RemoteTrackPublication, participant: RemoteParticipant) => {
          console.log(`[VoiceBot] TrackSubscribed: ${track.kind}, source: ${publication.source}, from: ${participant.identity}`);
          if (track.kind === Track.Kind.Audio) {
            // Force subscription
            publication.setSubscribed(true);

            // Attach track
            const el = track.attach();
            el.className = 'voice-bot-audio';
            el.style.display = 'none';
            el.volume = 1.0;
            el.muted = false;
            document.body.appendChild(el);

            track.on(TrackEvent.AudioPlaybackStarted, () => {
              console.log(`[VoiceBot] ACTUAL AUDIO PLAYBACK DETECTED from: ${participant.identity}`);
              if (participant instanceof RemoteParticipant) setIsSpeaking(true);
            });

            // Force play and log status
            el.play().then(() => {
              console.log(`[VoiceBot] AUDIO ELEMENT PLAY() SUCCESS: ${participant.identity}`);
            }).catch(err => {
              console.warn(`[VoiceBot] AUDIO ELEMENT PLAY() FAILED:`, err);
            });
          }
        })
        .on(RoomEvent.TrackUnsubscribed, (track: RemoteTrack) => {
          track.detach().forEach(el => el.remove());
        })
        .on(RoomEvent.ActiveSpeakersChanged, (speakers: Participant[]) => {
          const isAgentSpeaking = speakers.some(s => s instanceof RemoteParticipant);
          const isUserSpeaking = speakers.some(s => s === room.localParticipant);

          if (isAgentSpeaking) {
            console.log('[VoiceBot] Agent is speaking (detected by ActiveSpeakersChanged)');
            setIsSpeaking(true);
          } else {
            setIsSpeaking(false);
          }

          if (isUserSpeaking) setIsListening(true);
        })
        .on(RoomEvent.DataReceived, (payload, participant, kind, topic) => {
          // Comprehensive data channel logging
          if (topic === 'lk.transcription') {
            try {
              const decoder = new TextDecoder();
              const text = decoder.decode(payload);
              console.log(`[VoiceBot] DataReceived (lk.transcription) from ${participant?.identity}:`, text);
            } catch (e) { }
          } else {
            console.log(`[VoiceBot] DataReceived: kind=${kind}, topic=${topic}, from=${participant?.identity}`);
          }
        });

      // Use the global LiveKit URL (same as Acmevoice Assistant)
      const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL;
      if (!livekitUrl) {
        throw new Error('LiveKit URL is not configured in environment variables');
      }

      console.log(`[VoiceBot] Connecting to Global LiveKit at: ${livekitUrl}`);
      await room.connect(livekitUrl, token);

      // 3. Publish local audio (user speaking)
      await room.localParticipant.setMicrophoneEnabled(true);
      setIsListening(true);
      console.log('[VoiceBot] User microphone published');

    } catch (err: any) {
      console.error('[VoiceBot] Error starting call:', err);
      setError(err.message || 'Failed to start real-time call');
    }
  }, [backendUrl, pathname, isHydrated, hasQuota]);

  const endCall = useCallback(() => {
    if (roomRef.current) {
      roomRef.current.disconnect();
      roomRef.current = null;
    }
    setIsCallActive(false);
    setIsListening(false);
    setIsSpeaking(false);
    setIsConnected(false);
    setMessages([]);
    setError(null);
  }, []);

  // Track usage while call is active
  useEffect(() => {
    if (!isCallActive) return;

    const interval = setInterval(() => {
      incrementUsage(1);

      // Auto-end if quota reached
      if (getRemainingSeconds() <= 0) {
        endCall();
        toast.error("Daily session limit reached. Call ended.");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isCallActive, incrementUsage, getRemainingSeconds, endCall]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (roomRef.current) {
        roomRef.current.disconnect();
      }
    };
  }, []);

  return {
    isCallActive,
    isSpeaking,
    isListening,
    messages,
    startCall,
    endCall,
    error,
    isConnected
  };
};