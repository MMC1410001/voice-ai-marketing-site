"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { usePathname } from "next/navigation";

const AdminShowcase = () => {
  const pathname = usePathname();
  const regionalPrefix = pathname.startsWith("/ar-sa") ? "/ar-sa" : pathname.startsWith("/en-sa") ? "/en-sa" : "";

  return (
    <section className="relative overflow-hidden pt-10 md:pt-12 pb-24 md:pb-28 bg-[#f4f7ff] transition-colors duration-500">
      {/* 🎭 Deep Atmospheric Blue Stage */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Layer 1: Soft Blue Foundation */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f4f7ff] via-[#e5eeff] to-[#f4f7ff]" />

        {/* Layer 2: Vibrant Blue & Indigo Glows */}
        <div
          className="absolute top-1/4 left-[-10%] w-[70%] h-[70%] rounded-full opacity-[0.12] blur-[150px]"
          style={{ background: 'radial-gradient(circle, #4f46e5 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-[-10%] w-[70%] h-[70%] rounded-full opacity-[0.12] blur-[150px]"
          style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
        />

        {/* Layer 3: Central High-Intensity Atmospheric Halo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_60%)] blur-[100px]" />

        {/* Layer 4: Vertical Light Streaks (Curtain Effect) */}
        <div className="absolute inset-0 opacity-[0.4]">
          {[20, 40, 60, 80].map((left) => (
            <div
              key={left}
              className="absolute top-0 bottom-0 w-[250px] bg-gradient-to-b from-transparent via-blue-300/20 to-transparent blur-[120px]"
              style={{ left: `${left}%`, transform: 'translateX(-50%)' }}
            />
          ))}
        </div>
      </div>

      <div className="container-custom relative z-10">
        {/* Typography & CTA (Strict Global Styles) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex mb-8"
          >
            <span className="badge-primary">
              <Sparkles className="w-3.5 h-3.5" />
              Enterprise-Ready Platform
            </span>
          </motion.div>

          {/* Using Global Styles as requested */}
          <motion.h2 className="heading-xl text-foreground mb-6">
            Ready to Transform Your
            <br />
            <span className="gradient-text">
              Calling Operations?
            </span>
          </motion.h2>

          <motion.p className="text-body-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Replace scripted calls with self-learning meaningful conversations that qualify leads,
            resolve issues, and deliver outcomes.
          </motion.p>

          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href={`${regionalPrefix}/contact`}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all shadow-lg"
              style={{
                background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
                boxShadow: '0 0 30px hsl(var(--primary) / 0.35)'
              }}
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform rtl-flip" />
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default AdminShowcase;
