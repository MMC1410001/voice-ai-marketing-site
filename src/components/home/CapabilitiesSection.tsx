"use client";

import { motion } from "framer-motion";
import { Globe, Headphones, Shield, Zap, Brain, BarChart3, Languages, Clock } from "lucide-react";
import { useState } from "react";

const capabilities = [
  {
    icon: Headphones,
    title: "Always On",
    description: "24/7/365 coverage with zero fatigue, handling thousands of simultaneous calls flawlessly.",
    highlight: "100% Availability",
    animation: "pulse"
  },
  {
    icon: Languages,
    title: "Multilingual",
    description: "Native-level support for Arabic (multiple dialects), English, and 15+ other languages.",
    languages: ["Arabic", "English", "Spanish", "French", "German"],
    animation: "rotate"
  },
  {
    icon: Brain,
    title: "Instant Context",
    description: "Connects to your CRM to understand exactly who is calling and their complete history.",
    highlight: "Real-time Sync",
    animation: "sync"
  }
];

const CapabilitiesSection = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden bg-sonic-wave">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-4 inline-flex">
            <Clock className="w-3.5 h-3.5" />
            Always Ready to Work
          </span>
          <h2 className="heading-xl text-foreground mb-4">
            Empathetic, Autonomous, and<br />
            <span className="gradient-text">Always Ready to Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            AI voice agents that understand context, speak naturally, and resolve issues autonomously
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability, idx) => (
            <CapabilityCard key={capability.title} capability={capability} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CapabilityCard = ({ capability, idx }: { capability: any; idx: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  const renderAnimation = () => {
    switch (capability.animation) {
      case "pulse":
        return (
          <div className="flex gap-1 h-8 items-end justify-center mb-4">
            {[0.4, 0.7, 1, 0.8, 0.5].map((h, i) => (
              <motion.div
                key={i}
                className="w-1 bg-primary/40 rounded-full"
                animate={isHovered ? { height: [4, 24 * h, 4] } : { height: 4 }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        );
      case "sync":
        return (
          <div className="relative h-8 flex items-center justify-center mb-4">
            <motion.div
              className="absolute w-8 h-8 rounded-full border-2 border-primary/20"
              animate={isHovered ? { scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <Zap className="w-4 h-4 text-primary" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
          <capability.icon className="w-7 h-7" />
        </div>

        {/* Content */}
        <h3 className="text-xl font-semibold text-foreground mb-3">
          {capability.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {capability.description}
        </p>

        {/* Animated element */}
        {renderAnimation()}

        {/* Languages showcase for multilingual */}
        {capability.languages && (
          <div className="flex flex-wrap gap-2 mt-4">
            {capability.languages.slice(0, 4).map((lang: string) => (
              <span
                key={lang}
                className="text-xs px-3 py-1.5 rounded-full bg-secondary text-muted-foreground"
              >
                {lang}
              </span>
            ))}
          </div>
        )}

        {/* Highlight badge */}
        {capability.highlight && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20 text-sm font-medium text-primary mt-4">
            <Zap className="w-3.5 h-3.5" />
            {capability.highlight}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CapabilitiesSection;
