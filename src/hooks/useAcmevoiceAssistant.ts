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
    Track
} from 'livekit-client';

interface AssistantMessage {
    role: 'agent' | 'user';
    text: string;
    timestamp: number;
}

interface UseAcmevoiceAssistantReturn {
    isCallActive: boolean;
    isSpeaking: boolean;
    isListening: boolean;
    messages: AssistantMessage[];
    startCall: () => Promise<void>;
    endCall: () => void;
    error: string | null;
    isGulf: boolean;
}

export const useAcmevoiceAssistant = (): UseAcmevoiceAssistantReturn => {
    const pathname = usePathname();
    const [isCallActive, setIsCallActive] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [messages, setMessages] = useState<AssistantMessage[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [isGulf, setIsGulf] = useState(false);

    const roomRef = useRef<Room | null>(null);
    const { incrementUsage, hasQuota, getRemainingSeconds, isHydrated } = useVoiceQuota();

    // Check for Gulf region on mount/pathname change
    useEffect(() => {
        const checkRegion = () => {
            // Strictly path-based detection: /en-sa or /ar-sa
            const isSaudiPath = pathname.includes('-sa');

            // Allow override via URL param for testing only (safe unguarded because it's in useEffect)
            const urlParams = new URLSearchParams(window.location.search);
            const forceSaudi = urlParams.get('test_translate') === 'true';

            setIsGulf(isSaudiPath || forceSaudi);
        };
        checkRegion();
    }, [pathname]);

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

            // 1. Fetch token from our API
            const roomName = `assist-${Date.now()}-${Math.random().toString(36).substring(7)}`;

            // For Saudi routes, we use the Arabic agent regardless of the page language
            const language = isGulf ? 'ar' : (pathname.startsWith('/ar-sa') ? 'ar' : 'en');

            const tokenUrl = `/api/acmevoice-assistant/token?room=${roomName}&language=${language}`;
            const tokenResponse = await fetch(tokenUrl);
            if (!tokenResponse.ok) {
                throw new Error('Failed to fetch assistant token');
            }
            const data = await tokenResponse.json();
            const token = data.token;
            console.log(`[Acmevoice] Token received for room: ${roomName} (Language: ${language})`);

            // 2. Connect to LiveKit Room
            const room = new Room({
                adaptiveStream: true,
                dynacast: true,
            });
            roomRef.current = room;

            // Setup event listeners
            room
                .on(RoomEvent.Connected, () => {
                    setIsCallActive(true);
                    console.log('Connected to Acmevoice Assistant Room');
                })
                .on(RoomEvent.Disconnected, () => {
                    setIsCallActive(false);
                    console.log('Disconnected from Acmevoice Assistant Room');
                })
                .on(RoomEvent.TrackSubscribed, (track: RemoteTrack, publication: RemoteTrackPublication, participant: RemoteParticipant) => {
                    if (track.kind === Track.Kind.Audio) {
                        // Audio from agent
                        track.attach();
                        setIsSpeaking(true);
                    }
                })
                .on(RoomEvent.TrackUnsubscribed, (track: RemoteTrack) => {
                    if (track.kind === Track.Kind.Audio) {
                        track.detach();
                        setIsSpeaking(false);
                    }
                })
                .on(RoomEvent.ActiveSpeakersChanged, (speakers: Participant[]) => {
                    // Determine if the agent is speaking
                    const isAgentSpeaking = speakers.some(s => s instanceof RemoteParticipant);
                    setIsSpeaking(isAgentSpeaking);
                });

            const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL_SAUDI;
            if (!livekitUrl) {
                throw new Error('Saudi LiveKit URL is not configured in environment variables');
            }
            console.log(`[Acmevoice] Connecting to Saudi LiveKit at: ${livekitUrl} for room: ${roomName}`);
            await room.connect(livekitUrl, token);

            // 3. Publish local audio (user speaking)
            await room.localParticipant.setMicrophoneEnabled(true);
            setIsListening(true);

        } catch (err: any) {
            console.error('[Acmevoice] Error starting Acmevoice Assistant call:', err);
            setError(err.message || 'Failed to start call');
        }
    }, [isGulf, pathname, isHydrated, hasQuota]);

    const endCall = useCallback(() => {
        if (roomRef.current) {
            roomRef.current.disconnect();
            roomRef.current = null;
        }
        setIsCallActive(false);
        setIsListening(false);
        setIsSpeaking(false);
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
        isGulf
    };
};
