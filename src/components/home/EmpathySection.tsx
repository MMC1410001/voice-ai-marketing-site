import { useState, useEffect, useRef, forwardRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Globe, MessageCircle, Zap, BarChart3, Phone, Volume2, Mic } from "lucide-react";

// Simulated conversation for demo
const demoConversation = [
  { role: "agent", text: "Hello! Thank you for calling Acmevoice. How can I help you today?" },
  { role: "user", text: "I'd like to know about your enterprise plans." },
  { role: "agent", text: "I'd be happy to help with that. Our enterprise plans include unlimited voice agents, 24/7 support, and custom integrations. Would you like me to connect you with our sales team?" },
  { role: "user", text: "Yes, please schedule a demo for next week." },
  { role: "agent", text: "Perfect! I've scheduled a demo for Tuesday at 2 PM. You'll receive a confirmation email shortly. Is there anything else I can help you with?" },
];

// Phone Interface Component
const PhoneInterface = ({ onCallAccepted, callAccepted, visibleCards }: { onCallAccepted: () => void; callAccepted: boolean; visibleCards: number[] }) => {
  const [phoneState, setPhoneState] = useState<'incoming' | 'connected'>('incoming');

  useEffect(() => {
    if (!callAccepted) {
      setPhoneState('incoming');
      return;
    }

    // Start with connected, then alternate: connected(5s) -> incoming(1.5s)
    setPhoneState('connected');

    const interval = setInterval(() => {
      setPhoneState('connected');
      setTimeout(() => setPhoneState('incoming'), 5000); // 5 seconds connected
    }, 6500); // 1.5s incoming time buffer

    return () => clearInterval(interval);
  }, [callAccepted]);

  return (
    <div className="relative mx-auto w-56 sm:w-64 md:w-72">
      {/* Phone Frame - Half screen view */}
      <div className="relative">
        {/* Phone Body */}
        <div className="bg-gray-900 rounded-t-[2.5rem] rounded-b-none p-2 pb-0 shadow-2xl">
          {/* Screen */}
          <div className="rounded-t-[2rem] border-t-[3px] border-l-[3px] border-r-[3px] border-gray-400 dark:border-gray-200 overflow-hidden relative bg-black" style={{ height: 200 }}>
            {/* Status Bar */}
            <div className="absolute top-0 left-0 right-0 h-6 bg-black flex items-center justify-between px-4 text-white text-xs">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-2 border border-white/50 rounded-sm">
                  <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                </div>
              </div>
            </div>

            {/* Dynamic Island */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-6 sm:h-7 rounded-full bg-black flex items-center justify-center gap-1">
              <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-white/40" />
              <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-white/60" />
            </div>

            {/* Screen Content */}
            <div className="pt-10 sm:pt-12 px-3 sm:px-4 bg-gradient-to-b from-gray-100 to-white h-full">
              <AnimatePresence mode="wait">
                {phoneState === 'incoming' ? (
                  <motion.div
                    key="incoming"
                    className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-gray-200"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                          <Phone className="w-5 h-5 text-white" />
                        </div>
                        <motion.div className="absolute inset-0 rounded-full border-2 border-blue-400" animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 2, repeat: Infinity }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900 font-medium text-sm">Acmevoice</p>
                        <p className="text-gray-500 text-xs">Incoming call...</p>
                      </div>
                    </div>

                    <div className="flex gap-2 sm:gap-3">
                      <button className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl bg-red-500 text-white text-xs sm:text-sm font-medium">Decline</button>
                      <button onClick={onCallAccepted} className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl bg-green-500 text-white text-xs sm:text-sm font-medium active:scale-95 transition-transform">Accept</button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="connected"
                    className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-gray-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full mx-auto mb-3 bg-blue-500 flex items-center justify-center">
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <p className="text-gray-900 font-medium text-sm mb-1">Acmevoice</p>
                      <div className="flex items-center justify-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full animate-pulse bg-blue-500"></div>
                        <span className="text-gray-500 text-xs">Connected</span>
                      </div>
                      <motion.p className="text-gray-700 text-xs leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.4 }}>
                        "Hello! How can I help you today?"
                      </motion.p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Feature Card Component
const FeatureCard = ({ icon: Icon, title, description, languages, visualElement, isHighlighted, isVisible, cardIndex }: {
  icon: any;
  title: string;
  description: string;
  languages?: string[];
  visualElement?: React.ReactNode;
  isHighlighted?: boolean;
  isVisible?: boolean;
  cardIndex?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
    transition={{ duration: 0.5, ease: "backOut", delay: cardIndex ? cardIndex * 0.1 : 0 }}
    className="group relative p-5 rounded-[2rem] bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden hover:scale-[1.02]"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 opacity-50 pointer-events-none" />

    <div className="relative z-10">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 shadow-inner">
          <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
        {visualElement && (
          <div className="scale-90 origin-top-right opacity-90">
            {visualElement}
          </div>
        )}
      </div>

      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-blue-600 transition-colors">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{description}</p>

      {languages && (
        <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-border/50">
          {languages.map((lang, i) => (
            <span key={i} className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-secondary/50 border border-secondary text-foreground/70">
              {lang}
            </span>
          ))}
        </div>
      )}
    </div>
  </motion.div>
);

const EmpathySection = () => {
  const [callAccepted, setCallAccepted] = useState(false);
  const [animationStarted, setAnimationStarted] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [animationComplete, setAnimationComplete] = useState(false);

  const ref = useRef(null);
  const cardRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  // Lower threshold (0.15) to ensure it triggers even on long mobile screens
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  // Removed problematic auto-scroll logic that could get "stuck" or be disorienting

  // Auto-trigger animation when scrolled into view
  useEffect(() => {
    if (isInView && !hasTriggered) {
      setHasTriggered(true);
      setTimeout(() => {
        handleCallAccepted();
      }, 800); // Shorter delay for better mobile UX
    }
  }, [isInView, hasTriggered]);

  const handleCallAccepted = () => {
    setCallAccepted(true);
    setAnimationStarted(true);

    // Desktop: Show cards once and keep them visible
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setTimeout(() => setVisibleCards([0]), 500);
      setTimeout(() => setVisibleCards([0, 1]), 800);
      setTimeout(() => setVisibleCards([0, 1, 2]), 1100);
      setTimeout(() => setVisibleCards([0, 1, 2, 3]), 1400);
    } else {
      // Mobile: Show cards sequentially once - speeded up for better flow
      setTimeout(() => setVisibleCards([0]), 300);
      setTimeout(() => setVisibleCards([0, 1]), 1000);
      setTimeout(() => setVisibleCards([0, 1, 2]), 1700);
      setTimeout(() => setVisibleCards([0, 1, 2, 3]), 2400);
      setTimeout(() => setAnimationComplete(true), 3000);
    }
  };

  return (
    <section ref={ref} className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-dark to-background" />

      {/* Gradient light effects - enhanced for light mode */}
      <div className="absolute inset-0">
        <div
          className="absolute top-32 right-10 w-96 h-96 rounded-full opacity-[0.18] dark:opacity-[0.18] blur-3xl"
          style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-20 left-20 w-80 h-80 rounded-full opacity-[0.14] dark:opacity-[0.14] blur-3xl"
          style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 left-10 w-64 h-64 rounded-full opacity-[0.12] dark:opacity-[0.12] blur-3xl"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
        />
        {/* Additional light mode enhancements */}
        <div
          className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full opacity-[0.10] dark:opacity-[0.07] blur-3xl"
          style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-32 right-1/3 w-40 h-40 rounded-full opacity-[0.08] dark:opacity-[0.05] blur-3xl"
          style={{ background: 'radial-gradient(circle, #ef4444 0%, transparent 70%)' }}
        />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "all" }} // Requires full visibility
          className="text-center mb-12 md:mb-16"
        >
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
              Interactive Demo
            </span>
          </motion.div>

          <h2 className="heading-xl text-foreground mb-8 px-4">
            <span className="gradient-text">Understands Intent.</span> Acts Autonomously.{" "}
            <span className="gradient-text">Always On.</span>
          </h2>
        </motion.div>

        {/* Phone Interface and Cards Layout */}
        <div className="max-w-6xl mx-auto">
          {/* Mobile: Stack all cards vertically */}
          <div className="block lg:hidden space-y-4 md:space-y-6">
            <div className="flex items-center justify-center mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <PhoneInterface onCallAccepted={handleCallAccepted} callAccepted={callAccepted} visibleCards={visibleCards} />
              </motion.div>
            </div>

            <div
              ref={cardRefs[0]}
              className="scroll-mt-20"
            >
              <FeatureCard
                icon={Globe}
                title="Multilingual"
                description="Break barriers with AI supporting 15+ languages."
                languages={["مرحبا", "Hello", "Bonjour", "Hola"]}
                visualElement={
                  <div className="relative w-12 h-12">
                    <div className="absolute bottom-0 left-0 bg-blue-100 text-blue-600 text-[10px] px-2 py-1 rounded-br-none rounded-xl shadow-sm border border-blue-200">Hello!</div>
                    <div className="absolute top-0 right-0 bg-green-100 text-green-600 text-[10px] px-2 py-1 rounded-bl-none rounded-xl shadow-sm border border-green-200">مرحبا</div>
                  </div>
                }
                isVisible={visibleCards.includes(0)}
                cardIndex={0}
              />
            </div>

            <div
              ref={cardRefs[1]}
              className="scroll-mt-20"
            >
              <FeatureCard
                icon={MessageCircle}
                title="Human-Like"
                description="Natural dialogue with emotion detection and context."
                visualElement={
                  <div className="flex items-center gap-1.5 bg-white dark:bg-gray-800 rounded-full px-2 py-1 shadow-sm border border-gray-100 dark:border-gray-700">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-medium">Happy</span>
                  </div>
                }
                isVisible={visibleCards.includes(1)}
                cardIndex={1}
              />
            </div>

            <div
              ref={cardRefs[2]}
              className="scroll-mt-20"
            >
              <FeatureCard
                icon={Zap}
                title="Instant Integration"
                description="Connect to your CRM, helpdesk, and telephony systems in minutes."
                visualElement={
                  <div className="flex flex-col gap-2 w-24 bg-white dark:bg-gray-800 rounded-xl p-2 shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold">CRM Sync</span>
                      <div className="w-6 h-3.5 bg-green-500 rounded-full relative"><div className="absolute right-0.5 top-0.5 w-2.5 h-2.5 bg-white rounded-full shadow-sm" /></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold">API</span>
                      <div className="w-6 h-3.5 bg-gray-200 dark:bg-gray-600 rounded-full relative"><div className="absolute left-0.5 top-0.5 w-2.5 h-2.5 bg-white rounded-full shadow-sm" /></div>
                    </div>
                  </div>
                }
                isVisible={visibleCards.includes(2)}
                cardIndex={2}
              />
            </div>

            <div
              ref={cardRefs[3]}
              className="scroll-mt-20"
            >
              <FeatureCard
                icon={BarChart3}
                title="Real-Time Analytics"
                description="Live dashboards with conversation insights, sentiment analysis, and metrics."
                visualElement={
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-2 shadow-sm border border-gray-100 dark:border-gray-700 w-24">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] text-muted-foreground">CSAT</span>
                      <span className="text-[9px] font-bold text-green-500">4.8</span>
                    </div>
                    <div className="flex items-end gap-0.5 h-6">
                      <div className="w-1.5 bg-blue-200 rounded-t-sm h-[40%]" />
                      <div className="w-1.5 bg-blue-300 rounded-t-sm h-[60%]" />
                      <div className="w-1.5 bg-blue-400 rounded-t-sm h-[80%]" />
                      <div className="w-1.5 bg-blue-500 rounded-t-sm h-[50%]" />
                      <div className="w-1.5 bg-blue-600 rounded-t-sm h-[90%]" />
                    </div>
                  </div>
                }
                isVisible={visibleCards.includes(3)}
                cardIndex={3}
              />
            </div>
          </div>

          {/* Desktop: Original layout */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-3 gap-6 mb-8">
              <FeatureCard
                icon={Globe}
                title="Multilingual"
                description="Break barriers with AI supporting 15+ languages."
                languages={["مرحبا", "Hello", "Bonjour", "Hola"]}
                visualElement={
                  <div className="relative w-12 h-12">
                    <div className="absolute bottom-0 left-0 bg-blue-100 text-blue-600 text-[10px] px-2 py-1 rounded-br-none rounded-xl shadow-sm border border-blue-200">Hello!</div>
                    <div className="absolute top-0 right-0 bg-green-100 text-green-600 text-[10px] px-2 py-1 rounded-bl-none rounded-xl shadow-sm border border-green-200">مرحبا</div>
                  </div>
                }
                isVisible={visibleCards.includes(0)}
                cardIndex={0}
              />

              <div className="flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <PhoneInterface onCallAccepted={handleCallAccepted} callAccepted={callAccepted} visibleCards={visibleCards} />
                </motion.div>
              </div>

              <FeatureCard
                icon={MessageCircle}
                title="Human-Like"
                description="Natural dialogue with emotion detection and context."
                visualElement={
                  <div className="flex items-center gap-1.5 bg-white dark:bg-gray-800 rounded-full px-2 py-1 shadow-sm border border-gray-100 dark:border-gray-700">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-medium">Happy</span>
                  </div>
                }
                isVisible={visibleCards.includes(1)}
                cardIndex={1}
              />
            </div>

            <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
              <FeatureCard
                icon={Zap}
                title="Instant Integration"
                description="Connect to your CRM, helpdesk, and telephony systems in minutes."
                visualElement={
                  <div className="flex flex-col gap-2 w-24 bg-white dark:bg-gray-800 rounded-xl p-2 shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold">CRM Sync</span>
                      <div className="w-6 h-3.5 bg-green-500 rounded-full relative"><div className="absolute right-0.5 top-0.5 w-2.5 h-2.5 bg-white rounded-full shadow-sm" /></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold">API</span>
                      <div className="w-6 h-3.5 bg-gray-200 dark:bg-gray-600 rounded-full relative"><div className="absolute left-0.5 top-0.5 w-2.5 h-2.5 bg-white rounded-full shadow-sm" /></div>
                    </div>
                  </div>
                }
                isVisible={visibleCards.includes(2)}
                cardIndex={2}
              />

              <FeatureCard
                icon={BarChart3}
                title="Real-Time Analytics"
                description="Live dashboards with conversation insights, sentiment analysis, and metrics."
                visualElement={
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-2 shadow-sm border border-gray-100 dark:border-gray-700 w-24">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] text-muted-foreground">CSAT</span>
                      <span className="text-[9px] font-bold text-green-500">4.8</span>
                    </div>
                    <div className="flex items-end gap-0.5 h-6">
                      <div className="w-1.5 bg-blue-200 rounded-t-sm h-[40%]" />
                      <div className="w-1.5 bg-blue-300 rounded-t-sm h-[60%]" />
                      <div className="w-1.5 bg-blue-400 rounded-t-sm h-[80%]" />
                      <div className="w-1.5 bg-blue-500 rounded-t-sm h-[50%]" />
                      <div className="w-1.5 bg-blue-600 rounded-t-sm h-[90%]" />
                    </div>
                  </div>
                }
                isVisible={visibleCards.includes(3)}
                cardIndex={3}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmpathySection;
