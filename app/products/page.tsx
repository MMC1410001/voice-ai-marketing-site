"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { productFeatures } from "@/data/mockData";
import { Cpu, Plug, BarChart3, Shield, Cloud, Code, AudioWaveform, Volume2 } from "lucide-react";
import AcmevoiceBot from "@/components/ui/AcmevoiceBot";

export default function Products() {
  const [activeTab, setActiveTab] = useState("core");
  const tabs = [
    { id: "core", label: "Core Capabilities", icon: Cpu },
    { id: "ai", label: "AI Engine", icon: Cpu },
    { id: "integrations", label: "Integrations", icon: Plug },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "security", label: "Security", icon: Shield },
    { id: "deployment", label: "Deployment", icon: Cloud },
  ];

  return (
    <Layout>
      <section className="section-padding section-dark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <svg className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-32 opacity-10" preserveAspectRatio="none">
            <motion.path
              d="M0,50 Q50,20 100,50 T200,50 T300,50 T400,50 T500,50 T600,50 T700,50 T800,50 T900,50 T1000,50"
              stroke="hsl(187 100% 50%)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </svg>
          <div className="absolute top-16 right-16 opacity-15">
            <AudioWaveform className="w-32 h-32 text-primary" />
          </div>
          <div className="absolute bottom-16 left-16 opacity-15">
            <Volume2 className="w-24 h-24 text-secondary" />
          </div>
        </div>

        <div className="container-custom text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center">
            <motion.div
              className="mb-8"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <AcmevoiceBot size="lg" state="listening" />
            </motion.div>
            <h1 className="heading-xl mb-6 text-surface-dark-foreground">Acmevoice Platform: <span className="gradient-text">Enterprise-Grade Voice AI</span></h1>
            <p className="text-lg text-surface-dark-foreground/70 max-w-2xl mx-auto">Everything you need to deploy, scale, and optimize AI voice agents.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 border-b border-border sticky top-16 md:top-20 bg-background/95 backdrop-blur-sm z-40">
        <div className="container-custom">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                <tab.icon className="w-4 h-4" />{tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(productFeatures[activeTab as keyof typeof productFeatures] || []).map((feature: any, idx: number) => (
              <motion.div key={feature.title || feature.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="glass-card-hover p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title || feature.name}</h3>
                <p className="text-sm text-muted-foreground">{feature.description || feature.category}</p>
                {feature.features && (
                  <ul className="mt-4 space-y-1">{feature.features.map((f: string) => <li key={f} className="text-xs text-muted-foreground">• {f}</li>)}</ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="developer" className="section-padding bg-card">
        <div className="container-custom max-w-3xl">
          <h2 className="heading-md text-center mb-8">Developer Tools</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <pre className="text-sm text-muted-foreground"><code>{`// Initialize Acmevoice SDK
import { AcmevoiceClient } from '@acmevoice-ai/sdk';

const client = new AcmevoiceClient({ apiKey: 'your-api-key' });

// Start a conversation
const session = await client.startSession({
  agent: 'sales-assistant',
  language: 'en-US'
});`}</code></pre>
          </div>
          <div className="flex justify-center gap-4 mt-6">
            <button className="btn-outline flex items-center gap-2"><Code className="w-4 h-4" /> View API Docs</button>
            <button className="btn-ghost">Open Sandbox</button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
