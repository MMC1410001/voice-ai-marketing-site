import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Heart, Building, Zap, Stethoscope, ShoppingCart, Play, Pause, ChevronLeft, ChevronRight, Shield } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAudioState } from "@/contexts/AudioStateContext";

const GCP_ASSETS_URL = process.env.NEXT_PUBLIC_GCP_ASSETS_URL || "https://storage.googleapis.com/acmevoice-website-assets";

const industries = [
  {
    id: "finance-support",
    name: "Finance Support",
    description: "Resolve customer queries without agent overload.",
    icon: CreditCard,
    color: "#3b82f6",
    features: ["Account Servicing", "Account Inquiries", "EMI Updates", "Support Routing"],
    audioSrc: `${GCP_ASSETS_URL}/audios/India/Finance.mp4`,
  },
  /*
    {
      id: "collections",
      name: "Collections",
      description: "Improve recovery rates with consistent follow-ups.",
      icon: Heart,
      color: "#8b5cf6",
      features: ["Recovery Operations", "Repayment Reminders", "Follow-ups", "Escalation Logic"],
    },
  */
  {
    id: "hospitality",
    name: "Hospitality",
    description: "Never miss a booking or guest request.",
    icon: Building,
    color: "#06b6d4",
    features: ["Guest Experience", "Booking Automation", "Call Handling", "Concierge Workflows"],
    audioSrc: `${GCP_ASSETS_URL}/audios/India/Hospitality.mp4`,
  },
  /*
    {
      id: "utilities",
      name: "Utilities",
      description: "Handle high-volume customer calls without service breakdowns.",
      icon: Zap,
      color: "#f59e0b",
      features: ["Customer Support", "Billing Queries", "Outage Updates", "Smart Escalation"],
    },
  */
  {
    id: "healthcare",
    name: "Healthcare",
    description: "Reduce front-desk load while improving patient response.",
    icon: Stethoscope,
    color: "#10b981",
    features: ["Patient Engagement", "Appointment Scheduling", "Visit Confirmations", "Reminders"],
    audioSrc: `${GCP_ASSETS_URL}/audios/India/Healthcare.mp4`,
    saudiAudioSrc: `${GCP_ASSETS_URL}/audios/Saudi/Delta-Medicine-Labs.mp3`,
  },
  {
    id: "retail",
    name: "Retail",
    description: "Keep customers informed at every order milestone.",
    icon: ShoppingCart,
    color: "#ef4444",
    features: ["Customer Communication", "Order Updates", "Delivery Alerts", "Loyalty Outreach"],
    audioSrc: `${GCP_ASSETS_URL}/audios/India/Ecom.mp4`,
    saudiAudioSrc: `${GCP_ASSETS_URL}/audios/Saudi/dkhoun-2.mp4`,
  },
  {
    id: "insurance",
    name: "Insurance",
    description: "Steamline claims and policy inquiries effortlessly.",
    icon: Shield,
    color: "#f59e0b",
    features: ["Claims Processing", "Policy Updates", "Premium Reminders", "Support Routing"],
    saudiAudioSrc: `${GCP_ASSETS_URL}/audios/Saudi/tawuniya-2.mp4`,
  },
];

const RotatingArc = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const audioRef = useRef<HTMLVideoElement | null>(null);

  const { isOrbActive, setIndustryDemoActive, setActiveIndustryColor } = useAudioState();
  const pathname = usePathname();
  useEffect(() => {
    const checkSaudiRoute = () => {
      // Strictly use path-based detection: /ar-sa or /en-sa
      // This ensures audios are NOT hidden on the base route "/"
      const isSaudiPath = pathname.startsWith('/ar-sa') || pathname.startsWith('/en-sa');
      setIsSaudiRoute(isSaudiPath);
    };
    checkSaudiRoute();
  }, [pathname]);

  const [isSaudiRoute, setIsSaudiRoute] = useState(false);

  // Filter industries based on region
  const displayedIndustries = isSaudiRoute
    ? industries.filter(ind => ["healthcare", "insurance", "retail"].includes(ind.id))
    : industries.filter(ind => !["collections", "utilities"].includes(ind.id));

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % displayedIndustries.length);
  }, [displayedIndustries.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + displayedIndustries.length) % displayedIndustries.length);
  }, [displayedIndustries.length]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const activeIndustry = displayedIndustries[activeIndex];

  // Audio Control Logic
  useEffect(() => {
    // Reset playing state when industry changes
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [activeIndex]);

  // Sync local playing state with global context
  useEffect(() => {
    setActiveIndustryColor(activeIndustry.color);
  }, [activeIndustry.color, setActiveIndustryColor]);

  useEffect(() => {
    setIndustryDemoActive(isPlaying);
  }, [isPlaying, setIndustryDemoActive]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Audio play failed:", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const togglePlay = () => {
    // Determine regional audio availability
    const hasAudio = isSaudiRoute
      ? !!(activeIndustry.saudiAudioSrc || activeIndustry.audioSrc)
      : !!activeIndustry.audioSrc;

    if (hasAudio && !isOrbActive) {
      setIsPlaying(!isPlaying);
      setIsAutoPlaying(false); // Stop rotation when user interacts
    }
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center">
      {/* Audio Element - Using video tag for .mp4 compatibility */}
      {(isSaudiRoute ? (activeIndustry.saudiAudioSrc || activeIndustry.audioSrc) : activeIndustry.audioSrc) && (
        <video
          ref={audioRef}
          src={isSaudiRoute ? (activeIndustry.saudiAudioSrc || activeIndustry.audioSrc) : activeIndustry.audioSrc}
          onEnded={() => {
            setIsPlaying(false);
            setIsAutoPlaying(true);
          }}
          onError={(e) => {
            console.error("Audio/Video load failed:", e);
            setIsPlaying(false);
          }}
          className="hidden"
          playsInline
          preload="auto"
          id={`audio-${activeIndustry.id}`}
        />
      )}

      {/* 1. Shallow Arc of Icons (The "Bridge") - HIDDEN ON MOBILE FOR PERFORMANCE */}
      {!isMobile && (
        <div className="relative w-full h-[120px] md:h-[140px] flex justify-center items-center overflow-visible">
          {/* Background Decorative Line */}
          <div className="absolute top-[85%] left-1/2 -translate-x-1/2 w-[70%] md:w-[50%] h-[100px] border-t border-dashed border-primary/10 rounded-[100%] opacity-20 pointer-events-none" />

          {displayedIndustries.map((industry, index) => {
            const total = displayedIndustries.length;
            const startAngle = -Math.PI * 0.85;
            const endAngle = -Math.PI * 0.15;
            const angleRange = endAngle - startAngle;
            const angle = startAngle + (index * (angleRange / (total - 1)));

            // Responsive radius for better centralization on mobile
            const radiusX = isMobile ? 145 : 320;
            const radiusY = isMobile ? 30 : 60;

            // x and y relative to the CENTER of the container
            // shifting x slightly left (-20px) on mobile for visual centering as requested
            const x = Math.cos(angle) * radiusX + (isMobile ? -20 : 0);
            // Shift y slightly down/up to fit the arc curve
            const y = Math.sin(angle) * radiusY + (isMobile ? 20 : 30);

            const isActive = index === activeIndex;

            return (
              <motion.div
                key={industry.id}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                animate={{ x, y, scale: isActive ? 1.2 : 0.75, opacity: isActive ? 1 : 0.4 }}
                transition={{ type: "spring", stiffness: 60, damping: 20 }}
              >
                <button
                  onClick={() => {
                    setActiveIndex(index);
                    setIsAutoPlaying(false);
                  }}
                  className={`group relative flex items-center justify-center w-11 h-11 md:w-15 md:h-15 rounded-full transition-all duration-500 ${isActive
                    ? "bg-card border-2 border-primary shadow-[0_0_30px_rgba(59,130,246,0.2)]"
                    : "bg-muted/10 border border-border/20 hover:border-primary/30 hover:bg-muted/20"
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-dot"
                      className="absolute -top-1.5 scale-110 w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_rgba(59,130,246,0.8)]"
                    />
                  )}
                  <industry.icon className={`w-5.5 h-5.5 md:w-7 md:h-7 transition-colors ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`} />
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* MOBILE ONLY: Simple Static Active Icon */}
      {isMobile && (
        <div className="flex justify-center mb-6">
          <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-card border-2 border-primary shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <activeIndustry.icon className="w-8 h-8 text-primary" />
          </div>
        </div>
      )}

      {/* 2. Active Content Area (Modern & Spacious) */}
      <div className="relative mt-6 w-full flex items-center justify-center gap-6 md:gap-12 px-4">

        {/* Left Focus Card */}
        <div className="hidden xl:block w-40">
          <AnimatePresence mode="wait">
            <motion.div
              key={`f1-${activeIndustry.id}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="p-3 rounded-2xl bg-card/30 backdrop-blur-lg border border-border/30 shadow-md transition-colors"
            >
              <div className="text-[9px] font-black text-primary/60 mb-1.5 tracking-widest uppercase">Target Focus</div>
              <div className="text-sm font-bold text-foreground mb-3">{activeIndustry.features[0]}</div>
              <div className="w-full h-1 bg-muted/20 rounded-full overflow-hidden">
                <motion.div animate={{ width: "85%" }} className="h-full bg-primary" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Central Display */}
        <div className="flex flex-col items-center text-center max-w-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <h3 className="text-3xl md:text-4xl font-black mb-2 gradient-text tracking-tight">
                {activeIndustry.name}
              </h3>

              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 max-w-[320px]">
                {activeIndustry.description}
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={togglePlay}
                disabled={!(isSaudiRoute ? (activeIndustry.saudiAudioSrc || activeIndustry.audioSrc) : activeIndustry.audioSrc) || isOrbActive}
                className={`group flex items-center gap-4 px-6 py-3 rounded-full backdrop-blur-xl border transition-all shadow-xl ${(isSaudiRoute ? (activeIndustry.saudiAudioSrc || activeIndustry.audioSrc) : activeIndustry.audioSrc) && !isOrbActive
                  ? "bg-secondary/50 border-border/50 hover:bg-secondary/80 cursor-pointer"
                  : "bg-muted/30 border-border/20 opacity-50 cursor-not-allowed"
                  }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${(isSaudiRoute ? (activeIndustry.saudiAudioSrc || activeIndustry.audioSrc) : activeIndustry.audioSrc) && !isOrbActive ? "bg-primary/20 group-hover:bg-primary/30" : "bg-muted/40"
                  }`}>
                  {isPlaying ? <Pause className="w-4 h-4 text-primary" /> : <Play className="w-4 h-4 text-primary ml-0.5" />}
                </div>
                <span className="text-xs font-bold tracking-wider text-foreground">
                  {isOrbActive
                    ? "VOICE AGENT ACTIVE"
                    : !(isSaudiRoute ? (activeIndustry.saudiAudioSrc || activeIndustry.audioSrc) : activeIndustry.audioSrc)
                      ? "NO DEMO AVAILABLE"
                      : "PLAY VOICE DEMO"
                  }
                </span>
                {(isSaudiRoute ? (activeIndustry.saudiAudioSrc || activeIndustry.audioSrc) : activeIndustry.audioSrc) && !isOrbActive && (
                  <div className="flex gap-1 items-end h-3 ml-1">
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-primary/40 rounded-full"
                        animate={isPlaying ? { height: [3, 12, 6, 10, 3] } : { height: 3 }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                )}
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Capability Card */}
        <div className="hidden xl:block w-40">
          <AnimatePresence mode="wait">
            <motion.div
              key={`f2-${activeIndustry.id}`}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="p-3 rounded-2xl bg-card/30 backdrop-blur-lg border border-border/30 shadow-md transition-colors"
            >
              <div className="text-[9px] font-black text-primary/60 mb-1.5 tracking-widest uppercase">Core Power</div>
              <div className="text-sm font-bold text-foreground">{activeIndustry.features[1]}</div>
              <div className="mt-3 flex flex-wrap gap-1">
                {activeIndustry.features.slice(1).map(f => (
                  <span key={f} className="text-[8px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 3. Navigation Indicators (Dots) */}
      <div className="flex gap-3 mt-6">
        {displayedIndustries.map((_, i) => (
          <button
            key={i}
            onClick={() => { setActiveIndex(i); setIsAutoPlaying(false); }}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${i === activeIndex ? "bg-primary w-5 shadow-[0_0_15px_rgba(59,130,246,0.6)]" : "bg-muted-foreground/20 hover:bg-muted-foreground/40"}`}
          />
        ))}
      </div>
    </div>


  );
};

const IndustryShowcase = () => {
  const pathname = usePathname();
  const { activeIndustryColor } = useAudioState();
  return (
    <section className="py-16 md:py-24 relative overflow-hidden flex flex-col justify-center bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="text-center mb-0 relative z-50">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex mb-4"
          >
            <span className="badge-primary shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Industry Solutions
            </span>
          </motion.div>

          <h2 className="heading-lg font-bold text-foreground tracking-tight">
            One Platform, Adapted for <span className="gradient-text">Every Industry</span>
          </h2>
        </div>

        {/* The Rotating Arc Component - Balanced Spacing */}
        <div className="mt-8 md:mt-10">
          <RotatingArc />
        </div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div
            className="relative py-7 md:py-8 px-8 md:px-14 rounded-[1.5rem] overflow-hidden group shadow-lg"
            style={{
              background: 'linear-gradient(145deg, hsl(var(--card)) 0%, hsl(var(--primary) / 0.08) 50%, hsl(var(--accent) / 0.05) 100%)',
              border: '1px solid hsl(var(--primary) / 0.2)'
            }}
          >
            {/* Animated background glows */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] -translate-y-1/2 translate-x-1/3 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 blur-[80px] translate-y-1/2 -translate-x-1/4 opacity-40" />

            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-grid-pattern" />

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 tracking-tight">
                  Enterprise or Custom <span className="text-primary">Use Case?</span>
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm max-w-xl leading-relaxed">
                  Get a demo configured to your workflows, KPIs, compliance needs, and customer outcomes.
                </p>
              </div>

              <div className="flex-shrink-0">
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {(() => {
                    const regionalPrefix = pathname.startsWith("/ar-sa") ? "/ar-sa" : pathname.startsWith("/en-sa") ? "/en-sa" : "";
                    return (
                      <Link
                        href={`${regionalPrefix}/contact`}
                        className="group flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all shadow-lg"
                        style={{
                          background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
                          boxShadow: '0 0 30px hsl(var(--primary) / 0.35)'
                        }}
                      >
                        Get Started
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl-flip" />
                      </Link>
                    );
                  })()}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IndustryShowcase;
