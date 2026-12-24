"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAudioState } from "@/contexts/AudioStateContext";

// Subtle Enterprise Starfield - Inspired by Intelekt AI
const StarField = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-[1.5px] h-[1.5px] bg-white rounded-full bg-primary/40"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        opacity: [0.1, 0.4, 0.1],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: Math.random() * 5
                    }}
                />
            ))}
        </div>
    );
};

const AntigravityBackground = () => {
    const [mounted, setMounted] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const isMobile = useIsMobile();
    const { activeIndustryColor } = useAudioState();

    // Optimization: Use MotionValues instead of State to prevent re-renders on every mouse move
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation for the mouse values
    const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20, mass: 1 });
    const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20, mass: 1 });

    useEffect(() => {
        setMounted(true);

        let rafId: number | null = null;
        let lastMouseX = 0;
        let lastMouseY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            lastMouseX = e.clientX;
            lastMouseY = e.clientY;

            if (rafId !== null) return;

            rafId = requestAnimationFrame(() => {
                if (!containerRef.current) {
                    rafId = null;
                    return;
                }

                const { innerWidth, innerHeight } = window;

                // Normalize mouse position from -1 to 1
                const x = (lastMouseX / innerWidth) * 2 - 1;
                const y = (lastMouseY / innerHeight) * 2 - 1;

                // Update MotionValues directly (no React render)
                mouseX.set(x);
                mouseY.set(y);

                rafId = null;
            });
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
            }
        };
    }, [mouseX, mouseY]);

    if (!mounted) return null;

    // Blob configuration - Original colors
    const blobs = [
        {
            id: 1,
            color: "radial-gradient(circle, rgba(96, 165, 250, 0.6) 0%, rgba(96, 165, 250, 0) 70%)", // Lighter Blue
            size: "w-[800px] h-[800px]",
            initial: { x: "-20%", y: "-20%", scale: 1, rotate: 0 },
            animate: {
                x: ["-20%", "10%", "-10%", "-20%"],
                y: ["-20%", "-10%", "10%", "-20%"],
                scale: [1, 1.2, 0.9, 1],
                rotate: [0, 90, 180, 0],
            },
            duration: 20,
            parallaxFactor: 20
        },
        {
            id: 2,
            color: "radial-gradient(circle, rgba(167, 139, 250, 0.6) 0%, rgba(167, 139, 250, 0) 70%)", // Lighter Purple
            size: "w-[600px] h-[600px]",
            initial: { x: "80%", y: "10%", scale: 1, rotate: 0 },
            animate: {
                x: ["80%", "60%", "90%", "80%"],
                y: ["10%", "30%", "-10%", "10%"],
                scale: [1, 1.3, 0.8, 1],
                rotate: [0, -60, -120, 0],
            },
            duration: 15,
            delay: 1,
            parallaxFactor: -30
        },
        {
            id: 3,
            color: "radial-gradient(circle, rgba(103, 232, 249, 0.5) 0%, rgba(103, 232, 249, 0) 70%)", // Lighter Cyan
            size: "w-[500px] h-[500px]",
            initial: { x: "20%", y: "80%", scale: 1, rotate: 0 },
            animate: {
                x: ["20%", "40%", "0%", "20%"],
                y: ["80%", "60%", "90%", "80%"],
                scale: [0.9, 1.1, 1, 0.9],
                rotate: [0, 45, 90, 0],
            },
            duration: 18,
            delay: 2,
            parallaxFactor: 40
        },
        {
            id: 4,
            color: `radial-gradient(circle, ${activeIndustryColor}80 0%, transparent 70%)`, // Active Industry Vibe
            size: "w-[700px] h-[700px]",
            initial: { x: "60%", y: "60%", scale: 1, rotate: 0 },
            animate: {
                x: ["60%", "80%", "40%", "60%"],
                y: ["60%", "80%", "50%", "60%"],
                scale: [1.1, 0.9, 1.2, 1.1],
                rotate: [0, -90, -180, 0],
            },
            duration: 22,
            delay: 0.5,
            parallaxFactor: -20
        }
    ];

    return (
        <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-background/30 gpu-accelerated">
            {/* Base gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-transparent to-background z-10 opacity-60" />

            <StarField />

            {/* Floating Blobs - Reduced count on mobile */}
            {blobs.slice(0, isMobile ? 3 : blobs.length).map((blob) => (
                <Blob
                    key={blob.id}
                    blob={blob}
                    mouseX={smoothX}
                    mouseY={smoothY}
                />
            ))}

            {/* Cinematic Light Trails - Add-on */}
            {!isMobile && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.08]">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <motion.div
                            key={i}
                            className="absolute h-[1.5px] bg-gradient-to-r from-transparent via-primary to-transparent"
                            style={{
                                width: '100%',
                                top: `${20 + i * 15}%`,
                                left: 0,
                                opacity: 0.4
                            }}
                            animate={{
                                x: ['-100%', '100%'],
                                opacity: [0, 0.5, 0]
                            }}
                            transition={{
                                duration: 8 + i * 2,
                                repeat: Infinity,
                                delay: i * 3,
                                ease: "linear"
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Floating Bokeh Particles - Premium Depth */}
            {!isMobile && (
                <div className="absolute inset-0 pointer-events-none z-0">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="absolute rounded-full blur-[100px]"
                            style={{
                                width: 300 + i * 100,
                                height: 300 + i * 100,
                                background: i % 2 === 0 ? 'hsl(var(--primary) / 0.03)' : 'hsl(var(--accent) / 0.03)',
                                left: `${10 + i * 30}%`,
                                top: `${20 + i * 20}%`,
                            }}
                            animate={{
                                x: [0, 50, -30, 0],
                                y: [0, -40, 60, 0],
                                scale: [1, 1.1, 0.9, 1],
                            }}
                            transition={{
                                duration: 25 + i * 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

// Extracted component to cleaner handle the transform logic
const Blob = ({ blob, mouseX, mouseY }: { blob: any, mouseX: any, mouseY: any }) => {
    const x = useTransform(mouseX, (value: number) => value * blob.parallaxFactor);
    const y = useTransform(mouseY, (value: number) => value * blob.parallaxFactor);

    return (
        <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={{ x, y, position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none', willChange: 'transform' }}
        >
            <motion.div
                className={`absolute rounded-full mix-blend-screen filter blur-[80px] opacity-90 ${blob.size}`}
                style={{ background: blob.color, willChange: 'transform', transform: 'translateZ(0)' }}
                initial={blob.initial}
                animate={blob.animate}
                transition={{
                    duration: blob.duration,
                    repeat: Infinity,
                    ease: "linear",
                    delay: blob.delay || 0,
                    repeatType: "reverse"
                }}
            />
        </motion.div>
    );
};

export default AntigravityBackground;
