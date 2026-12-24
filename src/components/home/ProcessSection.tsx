"use client";

import { motion } from "framer-motion";
import { Settings, Rocket, TrendingUp, Clock, Users, BarChart3 } from "lucide-react";
import { useMemo, useState, useEffect } from "react";

const ProcessSection = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <section className="py-20 bg-background relative overflow-hidden" />;

  const steps = [
    {
      step: 1,
      title: "Setup",
      duration: "30 minutes",
      icon: Settings,
      description: "Connect your systems, configure workflows, and define how the AI should speak and act.",
      details: [
        "Secure CRM and data integrations",
        "Configurable voice, tone, and escalations",
        "Built-in compliance guardrails"
      ]
    },
    {
      step: 2,
      title: "Deploy",
      duration: "Same day",
      icon: Rocket,
      description: "Take your AI agent live with zero disruption to ongoing operations.",
      details: [
        "Production ready deployment",
        "Real time call monitoring and insights",
        "On the fly prompt and flow updates"
      ]
    },
    {
      step: 3,
      title: "Scale",
      duration: "Unlimited",
      icon: TrendingUp,
      description: "Handle production volumes confidently as usage grows.",
      details: [
        "10,000+ concurrent daily calls",
        "Multi-language and regional support",
        "Auto-scaling with advanced analytics"
      ]
    }
  ];

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Original Mesh Gradient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -50, 50, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] rounded-full opacity-[0.4] dark:opacity-[0.15] blur-[120px]"
          style={{ background: 'radial-gradient(circle, #dcfce7 0%, #dbeafe 40%, transparent 70%)' }}
        />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-4 inline-flex">
            <Clock className="w-3.5 h-3.5" />
            Simple 3-Step Process
          </span>
          <h2 className="heading-xl text-foreground mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Launch enterprise grade AI voice agents in days, not quarters
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg relative overflow-hidden">
                {/* Step Number Badge */}
                <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {step.step}
                </div>

                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <step.icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {step.description}
                </p>

                <ul className="space-y-3">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                      <span className="text-sm text-muted-foreground leading-tight">
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6"
        >
          {[
            { icon: Clock, value: "5 Days", label: "To Go-Live" },
            { icon: Users, value: "Dedicated", label: "Support" },
            { icon: BarChart3, value: "Day 1", label: "ROI Value" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border group hover:border-primary/20 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                <stat.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground mb-1">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;
