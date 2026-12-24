"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Filter, Mic, Phone, Headphones } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { industries } from "@/data/mockData";
import AcmevoiceBot from "@/components/ui/AcmevoiceBot";

export default function Solutions() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [isSaudiMode, setIsSaudiMode] = useState(false);

  useEffect(() => {
    const path = window.location.pathname;
    const isSaudiPath = path.startsWith('/ar-sa') || path.startsWith('/en-sa');
    const cookies = document.cookie.split('; ');
    const gulfCookie = cookies.find(row => row.startsWith('x-region-gulf='));
    const isGulf = gulfCookie ? gulfCookie.split('=')[1] === 'true' : false;
    setIsSaudiMode(isSaudiPath || isGulf);
  }, []);

  const displayedIndustries = isSaudiMode
    ? industries.filter(ind => ["hospitality", "healthcare", "retail"].includes(ind.id))
    : industries;

  return (
    <Layout>
      <section className="section-padding section-dark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 opacity-10">
            <Mic className="w-24 h-24 text-primary" />
          </div>
          <div className="absolute top-32 right-20 opacity-10">
            <Phone className="w-16 h-16 text-secondary" />
          </div>
          <div className="absolute bottom-20 left-1/4 opacity-10">
            <Headphones className="w-20 h-20 text-primary" />
          </div>
          <svg className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 opacity-20" viewBox="0 0 200 200">
            <motion.circle cx="100" cy="100" r="30" stroke="hsl(187 100% 50%)" strokeWidth="2" fill="none"
              initial={{ r: 30, opacity: 0.8 }}
              animate={{ r: 80, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle cx="100" cy="100" r="30" stroke="hsl(187 100% 50%)" strokeWidth="2" fill="none"
              initial={{ r: 30, opacity: 0.8 }}
              animate={{ r: 80, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            />
            <motion.circle cx="100" cy="100" r="30" stroke="hsl(187 100% 50%)" strokeWidth="2" fill="none"
              initial={{ r: 30, opacity: 0.8 }}
              animate={{ r: 80, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
            />
          </svg>
        </div>

        <div className="container-custom text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center">
            <motion.div
              className="mb-8"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <AcmevoiceBot size="lg" state="speaking" />
            </motion.div>
            <h1 className="heading-xl mb-6 text-surface-dark-foreground">
              Industry-Specific <span className="gradient-text">AI Voice Solutions</span>
            </h1>
            <p className="text-lg text-surface-dark-foreground/70 max-w-2xl mx-auto">
              Pre-built voice AI solutions tailored for your industry's unique challenges and workflows.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 border-b border-border sticky top-16 md:top-20 bg-background/95 backdrop-blur-sm z-40">
        <div className="container-custom">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            {["all", "Enterprise", "SMB", "Startup"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeFilter === filter ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
              >
                {filter === "all" ? "All Industries" : filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedIndustries.map((industry, idx) => (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="glass-card-hover p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <industry.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{industry.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{industry.shortDesc}</p>
                <ul className="space-y-2 mb-6">
                  {industry.solutions.slice(0, 3).map((solution) => (
                    <li key={solution} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {solution}
                    </li>
                  ))}
                </ul>
                <Link href={`/solutions/${industry.id}`} className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all">
                  View Solution <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
