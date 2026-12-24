"use client";

import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import { Globe, Zap, BarChart3, Mic, Target, Cpu } from "lucide-react";

export default function About() {
  const coreFeatures = [
    {
      icon: Mic,
      title: "Autonomous Voice Agents",
      desc: "Listen, understand, and act on customer requests in real time with human-like precision.",
      color: "primary"
    },
    {
      icon: Zap,
      title: "Seamless Integrations",
      desc: "Connects with CRMs, telephony platforms, and business systems to trigger instant workflows.",
      color: "primary"
    },
    {
      icon: Globe,
      title: "Industry-Ready",
      desc: "One platform adaptable for finance, healthcare, automotive, retail, and more.",
      color: "primary"
    },
    {
      icon: BarChart3,
      title: "Actionable Insights",
      desc: "Real-time dashboards and analytics to optimize every conversation and improve outcomes.",
      color: "primary"
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-28 md:pt-32 lg:pt-40 pb-20 bg-background relative overflow-hidden">
        {/* Subtle Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 bg-primary/30" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] opacity-15 bg-accent/20" />
          <div className="absolute inset-0 bg-dot-pattern opacity-30" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex mb-6"
            >
              <span className="badge-primary">
                <Cpu className="w-3.5 h-3.5" />
                Empowering Enterprises
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="heading-hero mb-8"
            >
              About <span className="gradient-text">Acmevoice</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-body-lg text-muted-foreground leading-relaxed px-4 md:px-0"
            >
              Acmevoice powers enterprise voice AI, enabling businesses to turn every human interaction into
              automated actions, actionable insights, and measurable competitive advantage. Our intelligent voice
              agents understand intent, respond naturally, and execute business tasks, all without human intervention.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-surface-dark relative">
        <div className="container-custom relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-4">
                <Target className="w-4 h-4" />
                Our Vision
              </div>
              <h2 className="heading-lg mb-6">
                To be the <span className="gradient-text">conversational intelligence layer</span> for enterprises.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Turning every human interaction into automated actions, actionable insights, and measurable competitive advantage.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 relative w-full max-w-md mx-auto md:max-w-none"
            >
              <div className="relative aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group">
                <Image
                  src="/vision.png"
                  alt="Acmevoice Vision"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />

                {/* Visual Accent */}
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              {/* Decorative Glow */}
              <div className="absolute -inset-4 bg-primary/10 blur-3xl -z-10 opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Acmevoice Section */}
      <section className="section-padding bg-background relative overflow-hidden">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg mb-4">Why <span className="gradient-text">Acmevoice</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built from the ground up to solve complex enterprise communication challenges.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreFeatures.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="p-8 rounded-3xl border bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-glow-primary group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${feature.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10'
                  }`}>
                  <feature.icon className={`w-7 h-7 ${feature.color === 'primary' ? 'text-primary' : 'text-accent'
                    }`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="pb-32 bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto p-12 rounded-[2.5rem] bg-surface-dark border border-white/5 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <span className="text-5xl font-serif text-primary/20 absolute top-8 left-8">"</span>
            <p className="text-xl md:text-2xl font-medium text-foreground italic relative z-10 leading-relaxed">
              Our mission is to bridge the gap between human speech and digital execution, making communication
              the most powerful asset of every large-scale enterprise.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent" />
              <div className="text-left">
                <p className="text-sm font-bold text-foreground">Future-Proof AI</p>
                <p className="text-xs text-muted-foreground">The Acmevoice Philosophy</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
