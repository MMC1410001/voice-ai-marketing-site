"use client";

import React from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, Volume2, Play } from "lucide-react";
import { useState, useEffect, useMemo, forwardRef, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";

// Word Rotator Component
const WordRotator = () => {
  const words = ["Listen", "Think", "Acts"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="inline-flex relative align-baseline" style={{ overflow: 'visible' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="inline-block whitespace-nowrap"
          style={{
            willChange: 'transform, opacity',
            transform: 'translateZ(0)',
            fontFamily: 'inherit',
            fontWeight: 700,
            fontSize: 'inherit',
            lineHeight: 'inherit',
            letterSpacing: 'inherit',
          }}
        >
          <span className="gradient-text">
            {words[index]}
          </span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
import Link from "next/link";
import AntigravityBackground from "./AntigravityBackground";
import { useVoiceBot } from "@/hooks/useVoiceBot";
import { useAcmevoiceAssistant } from "@/hooks/useAcmevoiceAssistant";
import { useToast } from "@/hooks/use-toast";
import { useAudioState } from "@/contexts/AudioStateContext";
import { useIsMobile } from "@/hooks/use-mobile";

// Purple particles emanating from voice bot center
const OrbParticles = React.memo(({ isMobile }: { isMobile: boolean }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const particles = useMemo(() =>
    Array.from({ length: isMobile ? 8 : 12 }, (_, i) => ({
      id: i,
      angle: Math.random() * 360,
      maxRadius: 150 + Math.random() * 350,
      size: Math.random() * 8 + 4,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.8 + 0.4,
      rotationSpeed: (Math.random() - 0.5) * 60,
    })), [isMobile]
  );

  if (!mounted) return <div className="absolute inset-0 overflow-hidden pointer-events-none" />;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ contain: 'layout style paint' }}>
      <div className="absolute top-[45%] right-[22%] -translate-x-1/2 -translate-y-1/2 hidden lg:block">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              background: `radial-gradient(circle, hsl(var(--primary) / 0.40) 0%, hsl(var(--primary) / 0.20) 40%, transparent 70%)`,
              boxShadow: `0 0 ${particle.size * 3}px hsl(var(--primary) / 0.45)`,
              left: -particle.size / 2,
              top: -particle.size / 2,
              willChange: 'transform, opacity',
              transform: 'translateZ(0)',
            }}
            initial={{
              x: 0,
              y: 0,
              opacity: 0,
              scale: 0,
            }}
            animate={{
              x: [
                0,
                Math.cos(((particle.angle) * Math.PI) / 180) * particle.maxRadius * 0.5,
                Math.cos(((particle.angle + particle.rotationSpeed) * Math.PI) / 180) * particle.maxRadius,
              ],
              y: [
                0,
                Math.sin(((particle.angle) * Math.PI) / 180) * particle.maxRadius * 0.5,
                Math.sin(((particle.angle + particle.rotationSpeed) * Math.PI) / 180) * particle.maxRadius,
              ],
              opacity: [0, particle.opacity, particle.opacity * 0.6, 0],
              scale: [0, 1, 0.8, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Mobile version - Reduced count handled by useMemo above */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 lg:hidden">
        {particles.map((particle) => (
          <motion.div
            key={`mobile-${particle.id}`}
            className="absolute rounded-full"
            style={{
              width: particle.size * 0.7,
              height: particle.size * 0.7,
              background: `radial-gradient(circle, hsl(var(--primary) / 0.35) 0%, hsl(var(--primary) / 0.2) 40%, transparent 70%)`,
              boxShadow: isMobile ? 'none' : `0 0 ${particle.size * 2}px hsl(var(--primary) / 0.4)`, // No shadow on mobile
              left: -particle.size / 2,
              top: -particle.size / 2,
              willChange: 'transform, opacity',
              transform: 'translateZ(0)',
            }}
            initial={{
              x: 0,
              y: 0,
              opacity: 0,
              scale: 0,
            }}
            animate={{
              x: [
                0,
                Math.cos(((particle.angle) * Math.PI) / 180) * particle.maxRadius * 0.4,
                Math.cos(((particle.angle + particle.rotationSpeed) * Math.PI) / 180) * particle.maxRadius * 0.7,
              ],
              y: [
                0,
                Math.sin(((particle.angle) * Math.PI) / 180) * particle.maxRadius * 0.4,
                Math.sin(((particle.angle + particle.rotationSpeed) * Math.PI) / 180) * particle.maxRadius * 0.7,
              ],
              opacity: [0, particle.opacity, particle.opacity * 0.5, 0],
              scale: [0, 1, 0.6, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeOut",
            }}
          />
        ))}
      </div>
    </div>
  );
});

// Voice waveform visualization
const VoiceWaveform = React.memo(({ isActive, size = "md" }: { isActive: boolean; size?: "sm" | "md" | "lg" }) => {
  const heights = size === "lg" ? [0.3, 0.5, 0.8, 1, 0.9, 0.7, 1, 0.8, 0.5, 0.3] : [0.4, 0.7, 1, 0.8, 0.5];
  const barWidth = size === "lg" ? "w-1" : "w-0.5";
  const gap = size === "lg" ? "gap-1" : "gap-0.5";
  const maxHeight = size === "lg" ? 32 : size === "md" ? 20 : 12;

  return (
    <div className={`flex items-center justify-center ${gap}`} style={{ height: maxHeight }}>
      {heights.map((height, i) => (
        <motion.div
          key={i}
          className={`${barWidth} rounded-full`}
          style={{
            background: 'hsl(var(--primary) / 0.7)',
            willChange: 'height, background-color',
            transform: 'translateZ(0)',
          }}
          animate={isActive ? {
            height: [4, maxHeight * height, 4],
            backgroundColor: [
              'hsl(var(--primary) / 0.7)',
              'hsl(var(--primary) / 1)',
              'hsl(var(--primary) / 0.7)'
            ]
          } : { height: 4 }}
          transition={{
            duration: 0.6,
            repeat: isActive ? Infinity : 0,
            delay: i * 0.08,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
});

// Floating voice indicators
const FloatingVoiceIndicators = React.memo(() => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const indicators = useMemo(() =>
    Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      delay: Math.random() * 4,
      duration: 3 + Math.random() * 2,
    })), []
  );

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none hidden lg:block" style={{ contain: 'layout style paint' }}>
      {indicators.map((indicator) => (
        <motion.div
          key={indicator.id}
          className="absolute"
          style={{
            left: `${indicator.x}%`,
            top: `${indicator.y}%`,
            willChange: 'transform, opacity',
            transform: 'translateZ(0)',
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0.5, 1.2, 0.5],
            y: [-10, 10, -10]
          }}
          transition={{
            duration: indicator.duration,
            repeat: Infinity,
            delay: indicator.delay,
            ease: "easeInOut"
          }}
        >
          <div className="w-3 h-3 rounded-full bg-primary/30 flex items-center justify-center">
            <Volume2 className="w-2 h-2 text-primary" />
          </div>
        </motion.div>
      ))}
    </div>
  );
});

// Voice orb with enhanced call visualization
const VoiceAgentOrb = React.memo(({ isActive, isSpeaking, isListening, isMobile }: { isActive: boolean; isSpeaking: boolean; isListening: boolean; isMobile: boolean }) => {
  return (
    <div className="relative w-48 h-48 md:w-64 md:h-64 !bg-transparent !border-none !shadow-none ring-0 outline-none overflow-visible">
      {/* Outer pulse rings - Reduced count on mobile */}
      {isActive && (
        <>
          {[0, 0.5, 1].slice(0, isMobile ? 1 : 3).map((delay) => (
            <motion.div
              key={delay}
              className="absolute inset-0 rounded-full"
              style={{
                border: '1px solid hsl(var(--primary) / 0.25)',
                willChange: 'transform, opacity',
                transform: 'translateZ(0)',
              }}
              initial={{ scale: 1, opacity: 0.4 }}
              animate={{ scale: [1, 1.5, 2], opacity: [0.4, 0.2, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay, ease: "easeOut" }}
            />
          ))}
        </>
      )}

      {/* Outer ring - Simpler shadow on mobile */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: '1px solid hsl(var(--primary) / 0.15)',
          willChange: 'box-shadow',
          transform: 'translateZ(0)',
        }}
        animate={isActive ? {
          boxShadow: isMobile
            ? [
              "0 0 20px hsl(var(--primary) / 0.16)",
              "0 0 30px hsl(var(--primary) / 0.28)",
              "0 0 20px hsl(var(--primary) / 0.16)",
            ]
            : [
              "0 0 40px hsl(var(--primary) / 0.16)",
              "0 0 60px hsl(var(--primary) / 0.28)",
              "0 0 40px hsl(var(--primary) / 0.16)",
            ]
        } : {}}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Core orb with premium gradient - Simplified shadow */}
      <motion.div
        className="absolute inset-6 rounded-full flex items-center justify-center"
        style={{
          border: isActive ? '1px solid hsl(var(--primary) / 0.4)' : '1px solid hsl(var(--primary) / 0.15)',
          boxShadow: isActive ? (isMobile ? 'none' : 'inset 0 0 20px hsl(221, 83%, 53%, 0.2)') : 'none',
          willChange: 'transform, background',
          transform: 'translateZ(0)',
        }}
        initial={false}
        animate={{
          scale: [1, 1.03, 1],
          background: isActive
            ? 'linear-gradient(135deg, hsl(222, 47%, 11%) 0%, hsl(217, 91%, 60%) 100%)'
            : 'linear-gradient(135deg, hsl(221, 83%, 53%, 0.4) 0%, hsl(215, 25%, 27%, 0.3) 100%)',
        }}
        transition={{
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          background: { duration: 0.8, ease: "easeInOut" }
        }}
      >
        <VoiceWaveform isActive={isSpeaking} size="lg" />
      </motion.div>

      {/* Voice connection lines - Hidden on mobile */}
      {isActive && !isMobile && (
        <div className="absolute inset-0 pointer-events-none">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute w-px h-8 bg-gradient-to-t from-primary/60 to-transparent"
              style={{
                left: '50%',
                top: '50%',
                transformOrigin: 'bottom center',
                transform: `rotate(${i * 90}deg) translateY(-120px)`,
                willChange: 'opacity, transform',
              }}
              animate={{
                opacity: [0.3, 0.8, 0.3],
                scaleY: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
});


const HeroSection = () => {
  const pathname = usePathname();
  const {
    isCallActive: isDemoActive,
    isSpeaking: isDemoSpeaking,
    isListening: isDemoListening,
    startCall: startDemoCall,
    endCall: endDemoCall,
    error: demoError,
  } = useVoiceBot();

  const {
    isCallActive: isLiveActive,
    isSpeaking: isLiveSpeaking,
    isListening: isLiveListening,
    startCall: startLiveCall,
    endCall: endLiveCall,
    error: liveError,
    isGulf
  } = useAcmevoiceAssistant();

  const { toast } = useToast();
  const { isIndustryDemoActive, setOrbActive } = useAudioState();
  const isMobile = useIsMobile();

  useEffect(() => {
    const error = isGulf ? liveError : demoError;
    if (error) {
      toast({
        variant: "destructive",
        title: "Call Error",
        description: error,
      });
    }
  }, [demoError, liveError, isGulf, toast]);

  useEffect(() => {
    console.log(`[Acmevoice] Route: ${pathname} -> Using ${isGulf ? 'Saudi (Live Assistant)' : 'Global (Demo Mode)'} Cluster`);
  }, [isGulf]);

  const isCallActive = isGulf ? isLiveActive : isDemoActive;
  const isSpeaking = isGulf ? isLiveSpeaking : isDemoSpeaking;
  const isListening = isGulf ? isLiveListening : isDemoListening;

  // Sync call active state with global audio context
  useEffect(() => {
    setOrbActive(isCallActive);
  }, [isCallActive, setOrbActive]);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [isConnecting, setIsConnecting] = useState(false);
  const [clickHash, setClickHash] = useState(0);

  const toggleCall = useCallback(async () => {
    setClickHash(Date.now());

    // Check if industry demo is playing
    if (isIndustryDemoActive) {
      toast({
        variant: "default",
        title: "Audio in Progress",
        description: "Please pause the Industry Demo before starting the Voice Agent.",
      });
      return;
    }

    if (isConnecting) return;

    setIsConnecting(true);
    try {
      if (isGulf) {
        if (isLiveActive) {
          endLiveCall();
        } else {
          await startLiveCall();
        }
      } else {
        if (isDemoActive) {
          endDemoCall();
        } else {
          await startDemoCall();
        }
      }
    } finally {
      setIsConnecting(false);
    }
  }, [
    isGulf,
    isLiveActive,
    isDemoActive,
    startLiveCall,
    endLiveCall,
    startDemoCall,
    endDemoCall,
    isConnecting,
    isIndustryDemoActive,
    toast
  ]);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-4.5rem)] flex items-center overflow-hidden bg-background pt-24 md:pt-28 lg:pt-32 pb-20 gpu-accelerated">
      {/* Bottom Gradient Overlay for Section Blending */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
      <AntigravityBackground />

      {/* Premium glow spots - reduced opacity since we have dynamic background */}
      <div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
        style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.25) 0%, transparent 60%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] opacity-15"
        style={{ background: 'radial-gradient(circle, hsl(var(--accent) / 0.22) 0%, transparent 60%)' }}
      />

      {/* Purple particles */}
      <OrbParticles isMobile={!!isMobile} />

      {/* Floating voice indicators - Hidden on mobile */}
      {!isMobile && <FloatingVoiceIndicators />}

      {/* Dot pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div>
            {/* Badge */}
            <motion.div
              className="inline-flex mb-6"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span className="badge-primary">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: 'hsl(var(--primary))' }}
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                Live Voice AI Demo
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="hero-title mb-6">
              Voice AI Agents That <WordRotator />
            </h1>

            {/* Subheadline */}
            <motion.p
              className="text-body-lg text-muted-foreground mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              Deploy enterprise grade AI voice agents that handle real customer conversations, naturally, intelligently, and at scale.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              {/* Detect regional prefix */}
              {(() => {
                const regionalPrefix = pathname.startsWith("/ar-sa") ? "/ar-sa" : pathname.startsWith("/en-sa") ? "/en-sa" : "";
                return (
                  <motion.div
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href={`${regionalPrefix}/contact`}
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all shadow-lg"
                      style={{
                        background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
                        boxShadow: '0 0 30px hsl(var(--primary) / 0.35)'
                      }}
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5 rtl-flip" />
                    </Link>
                  </motion.div>
                );
              })()}
              {/* 
              <motion.button
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full font-medium text-foreground border border-border bg-card/80 hover:bg-card transition-all"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-4 h-4" />
                Watch Video
              </motion.button>
              */}
            </motion.div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 md:gap-12 pl-2">
              {[
                { value: "45M+", label: "Calls/Month" },
                { value: "15+", label: "Languages" },
                { value: "<500ms", label: "Response Time" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.3 + i * 0.15, duration: 0.4 }}
                  className="text-center min-w-[70px]"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.p
                    className="text-base md:text-lg font-bold text-foreground mb-1.5"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.5 + i * 0.15 }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-[10px] md:text-xs text-muted-foreground whitespace-nowrap">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Voice Agent Demo */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="relative !bg-transparent !border-none !shadow-none overflow-visible gpu-accelerated"
          >
            <div className="relative flex flex-col items-center !bg-transparent !border-none !shadow-none overflow-visible w-full py-10 md:py-16">
              {/* Voice Orb - Container optimized for tight spacing */}
              <div className="relative flex flex-col items-center justify-center !bg-transparent !border-none !shadow-none overflow-visible">
                <div className="flex items-center justify-center w-full">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{
                      scale: 1,
                      opacity: 1,
                      y: 0
                    }}
                    viewport={{ once: true }}
                    whileTap={{ scale: 0.92 }}
                    transition={{
                      scale: { delay: 0.6, duration: 0.6, ease: "easeOut" },
                      opacity: { delay: 0.6, duration: 0.6, ease: "easeOut" },
                      y: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
                      layout: { duration: 0.3 }
                    }}
                    onClick={toggleCall}
                    className="cursor-pointer relative focus:outline-none select-none z-20"
                  >
                    {/* Click ripple effect - only shows when inactive */}
                    <AnimatePresence>
                      {clickHash > 0 && (
                        <motion.div
                          key={clickHash}
                          className="absolute inset-0 rounded-full"
                          initial={{ scale: 1, opacity: 0.8, borderWidth: '2px' }}
                          animate={{ scale: 1.6, opacity: 0, borderWidth: '0px' }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          style={{
                            borderColor: 'hsl(var(--primary))',
                            borderStyle: 'solid',
                            pointerEvents: 'none',
                            zIndex: 50
                          }}
                        />
                      )}
                    </AnimatePresence>

                    {/* Connection Loading State */}
                    {isConnecting && (
                      <div className="absolute inset-0 rounded-full flex items-center justify-center z-50">
                        <motion.div
                          className="w-full h-full rounded-full border-4 border-primary/30 border-t-primary"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                      </div>
                    )}

                    <VoiceAgentOrb isActive={isCallActive} isSpeaking={isSpeaking} isListening={isListening} isMobile={!!isMobile} />
                  </motion.div>
                </div>

                {/* Click to activate hint - Positioned with space from orb */}
                <div className="h-6 flex items-center justify-center w-full mt-6">
                  <AnimatePresence mode="wait">
                    {!isConnecting && (
                      <motion.p
                        key={isCallActive ? "end-call" : "start-call"}
                        className="text-center text-foreground/80 text-sm font-bold tracking-wide animate-pulse whitespace-nowrap"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.3 }}
                      >
                        {isCallActive ? "Tap to End Call" : "Tap to Speak"}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div >
    </section >
  );
};

export default HeroSection;