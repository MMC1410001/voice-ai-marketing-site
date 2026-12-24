"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { toast } from "sonner";
import CountrySelector from "@/components/ui/CountrySelector";
import { usePathname } from "next/navigation";

export default function ContactPage() {
  const pathname = usePathname();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    if (pathname.startsWith("/ar-sa") || pathname.startsWith("/en-sa")) {
      setFormData(prev => ({ ...prev, countryCode: "+966" }));
    } else {
      setFormData(prev => ({ ...prev, countryCode: "+91" }));
    }
  }, [pathname]);

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/[\s()-]/g, ''));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;

    const newErrors = {
      name: "",
      email: "",
      phone: "",
    };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    setErrors(newErrors);

    if (!newErrors.name && !newErrors.email && !newErrors.phone) {
      setIsSubmitting(true);
      const isArabic = pathname.startsWith("/ar-sa");

      const loadingMsg = isArabic ? "جاري إرسال رسالتك..." : "Sending your message...";
      const successMsg = isArabic
        ? "تم إرسال الرسالة بنجاح! سنتواصل معك قريباً."
        : "Message sent successfully! We'll be in touch soon.";
      const errorMsg = isArabic
        ? "فشل في إرسال الرسالة. يرجى المحاولة مرة أخرى."
        : "Failed to send message. Please try again.";
      const generalErrorMsg = isArabic
        ? "حدث خطأ. يرجى المحاولة مرة أخرى في وقت لاحق."
        : "An error occurred. Please try again later.";

      const toastId = toast.loading(loadingMsg);

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (response.ok) {
          toast.success(successMsg, { id: toastId });
          setFormData({
            name: "",
            email: "",
            countryCode: isArabic || pathname.startsWith("/en-sa") ? "+966" : "+91",
            phone: "",
            company: "",
            service: "",
            message: "",
          });
        } else {
          toast.error(result.error?.message || errorMsg, { id: toastId });
        }
      } catch (error) {
        toast.error(generalErrorMsg, { id: toastId });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData({ ...formData, [name]: numericValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    if (errors[name as keyof typeof errors]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const meshGradients = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 300 + 200,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 3,
      color: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981'][i % 4],
    })), []
  );

  const waveParticles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: (i / 30) * 100,
      baseY: 50,
      amplitude: Math.random() * 20 + 10,
      frequency: Math.random() * 2 + 1,
      phase: Math.random() * Math.PI * 2,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    })), []
  );

  const particles = useMemo(() =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 2,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.2,
    })), []
  );

  return (
    <Layout>
      <section className="min-h-screen bg-background relative overflow-hidden pt-10">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-[0.35] dark:opacity-[0.20] blur-3xl"
            style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-20 right-20 w-80 h-80 rounded-full opacity-[0.28] dark:opacity-[0.16] blur-3xl"
            style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-[0.25] dark:opacity-[0.14] blur-3xl"
            style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/95 to-background" />
        </div>

        <div className="relative min-h-screen grid lg:grid-cols-2 overflow-hidden">
          {/* Left Side - Content with Animated Background */}
          <div className="relative flex items-center justify-center p-6 pt-24 lg:pt-16 lg:p-12 overflow-hidden min-h-[50vh] lg:min-h-screen">
            {/* Procedural Particle Wave Background */}
            <svg className="absolute inset-0 w-full h-full opacity-25" style={{ contain: 'paint' }}>
              {/* Wave particles */}
              {waveParticles.map((particle) => (
                <motion.circle
                  key={particle.id}
                  cx={`${particle.x}%`}
                  r="3"
                  fill="currentColor"
                  className="text-primary"
                  style={{ willChange: 'transform, opacity' }}
                  animate={{
                    cy: [
                      `${particle.baseY + Math.sin(particle.phase) * particle.amplitude}%`,
                      `${particle.baseY + Math.sin(particle.phase + Math.PI) * particle.amplitude}%`,
                      `${particle.baseY + Math.sin(particle.phase) * particle.amplitude}%`,
                    ],
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{
                    duration: particle.duration,
                    repeat: Infinity,
                    delay: particle.delay,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </svg>

            {/* Shader-like mesh gradient background */}
            <div className="absolute inset-0 overflow-hidden" style={{ contain: 'paint' }}>
              {meshGradients.map((mesh) => (
                <motion.div
                  key={mesh.id}
                  className="absolute rounded-full blur-3xl"
                  style={{
                    width: mesh.size,
                    height: mesh.size,
                    left: `${mesh.x}%`,
                    top: `${mesh.y}%`,
                    background: `radial-gradient(circle, ${mesh.color}35 0%, ${mesh.color}18 40%, transparent 70%)`,
                    willChange: 'transform',
                    transform: 'translateZ(0)',
                  }}
                  animate={{
                    x: [0, Math.random() * 150 - 75, 0],
                    y: [0, Math.random() * 150 - 75, 0],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: mesh.duration,
                    repeat: Infinity,
                    delay: mesh.delay,
                    ease: "easeInOut",
                  }}
                />
              ))}

              {/* Animated grid overlay */}
              <svg className="absolute inset-0 w-full h-full opacity-20">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* Animated wave lines */}
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={`wave-${i}`}
                  className="absolute w-full h-32"
                  style={{
                    top: `${20 + i * 20}%`,
                    background: `linear-gradient(90deg, transparent, #3b82f625, transparent)`,
                    transform: 'skewY(-2deg)',
                  }}
                  animate={{
                    x: ['-100%', '200%'],
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 12 + i * 2,
                    repeat: Infinity,
                    delay: i * 1.5,
                    ease: "linear",
                  }}
                />
              ))}
            </div>

            {/* Animated particles background */}
            <div className="absolute inset-0 overflow-hidden" style={{ contain: 'paint' }}>
              {particles.map((particle) => (
                <motion.div
                  key={particle.id}
                  className="absolute rounded-full"
                  style={{
                    width: particle.size,
                    height: particle.size,
                    left: `${particle.x}%`,
                    top: `${particle.y}%`,
                    background: `radial-gradient(circle, hsl(var(--primary) / ${particle.opacity * 1.5}) 0%, transparent 70%)`,
                    willChange: 'transform, opacity',
                    transform: 'translateZ(0)',
                  }}
                  animate={{
                    x: [0, Math.random() * 100 - 50, 0],
                    y: [0, Math.random() * 100 - 50, 0],
                    scale: [1, 1.5, 1],
                    opacity: [particle.opacity, particle.opacity * 0.5, particle.opacity],
                  }}
                  transition={{
                    duration: particle.duration,
                    repeat: Infinity,
                    delay: particle.delay,
                    ease: "easeInOut",
                  }}
                />
              ))}

              {/* Flowing lines */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={`line-${i}`}
                  className="absolute h-px w-full"
                  style={{
                    top: `${30 + i * 20}%`,
                    background: 'linear-gradient(90deg, transparent, hsl(var(--primary) / 0.5), transparent)',
                  }}
                  animate={{
                    x: ['-100%', '100%'],
                    opacity: [0, 0.5, 0],
                  }}
                  transition={{
                    duration: 8 + i * 2,
                    repeat: Infinity,
                    delay: i * 2,
                    ease: "linear",
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-lg relative z-10 mx-auto text-center lg:text-left lg:mx-0"
            >
              <h1 className="heading-hero text-foreground mb-6">
                Create Voice Agents That{" "}
                <span className="gradient-text">Think, Speak & Deliver</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Deploy intelligent voice agents that understand context, respond naturally,
                and take action—all while you focus on what matters most.
              </p>
            </motion.div>
          </div>

          {/* Right Side - Form */}
          <div className="flex items-center justify-center p-6 lg:p-12 bg-card/30 backdrop-blur-sm lg:border-l border-border/50 min-h-[60vh] lg:min-h-screen overflow-y-auto">
            <motion.form
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="w-full max-w-md space-y-4 py-4"
            >
              <div>
                <h2 className="heading-lg text-foreground mb-2">
                  Get in <span className="gradient-text">Touch</span>
                </h2>
                <p className="text-muted-foreground mb-6">
                  Ready to transform your customer experience? Let's talk.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full px-4 py-3 rounded-xl bg-input border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all ${errors.name ? 'border-red-500' : 'border-border'}`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="user@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-input border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all ${errors.email ? 'border-red-500' : 'border-border'}`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Phone *</label>
                <div className="flex gap-2">
                  <CountrySelector
                    value={formData.countryCode}
                    onChange={(code) => setFormData(prev => ({ ...prev, countryCode: code }))}
                    className="w-32"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="5550000000"
                    maxLength={10}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    className={`flex-1 min-w-0 px-4 py-3 rounded-xl bg-input border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all ${errors.phone ? 'border-red-500' : 'border-border'}`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Service</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value="">Select service</option>
                  <option value="inbound">Inbound</option>
                  <option value="outbound">Outbound</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                  className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your needs..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                className={`w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all btn-primary ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    Sending...
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
