"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { Globe, Mic2, Shield, BarChart3, Plug, UserCheck } from "lucide-react";
import React from "react";

const features = [
  {
    icon: Globe,
    title: "Regional Readiness",
    description: "GCC-optimized with local data centers, Arabic dialects support, and understanding of regional business practices.",
    highlight: "UAE, Saudi, Qatar, Kuwait",
    className: "md:col-span-2 md:row-span-1"
  },
  {
    icon: Mic2,
    title: "Natural Voice AI",
    description: "Human-like conversations with natural turn-taking and emotional intelligence.",
    highlight: "15+ languages",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Finance-grade encryption with SOC 2, ISO 27001, and GDPR compliance.",
    highlight: "SOC 2 · ISO 27001",
    className: "md:col-span-1 md:row-span-2"
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Live dashboards with conversation insights and sentiment analysis.",
    highlight: "Live insights",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    icon: Plug,
    title: "100+ Integrations",
    description: "Connect with CRMs, ERPs, and banking cores seamlessly.",
    highlight: "Plug & play",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    icon: UserCheck,
    title: "Smart Handoff",
    description: "Seamless escalation to human agents with full context.",
    highlight: "Zero context loss",
    className: "md:col-span-2 md:row-span-1"
  }
];

const FeatureCard = ({ feature, idx }: { feature: any; idx: number }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      onMouseMove={onMouseMove}
      className={`group relative overflow-hidden rounded-3xl border border-border/40 bg-card/20 p-8 backdrop-blur-md transition-all duration-500 hover:border-primary/40 ${feature.className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              hsl(var(--primary) / 0.15),
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <feature.icon className="h-6 w-6" />
          </div>
          <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground">
            {feature.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {feature.description}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">
            {feature.highlight}
          </span>
          <div className="h-1 w-12 rounded-full bg-border/40 transition-all group-hover:w-20 group-hover:bg-primary/40" />
        </div>
      </div>
    </motion.div>
  );
};

const FeaturesGrid = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden bg-vault">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="badge-primary mb-4 inline-flex">Enterprise Ready</span>
          <h2 className="heading-xl mb-4 text-foreground">
            Built for <span className="gradient-text">Enterprise Scale</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Security, scalability, and regional expertise integrated into every conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
          {features.map((feature, idx) => (
            <FeatureCard key={feature.title} feature={feature} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
