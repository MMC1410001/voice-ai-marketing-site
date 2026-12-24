import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Phone, MessageSquare, Users, Zap, ChevronRight } from "lucide-react";
import Link from "next/link";
import { industries } from "@/data/mockData";

const useCases = [
  { id: "inbound", label: "Inbound Calls", icon: Phone },
  { id: "outbound", label: "Outbound Calls", icon: Users },
  { id: "support", label: "Customer Support", icon: MessageSquare },
];

const IndustrySwitcher = () => {
  const [isSaudiMode, setIsSaudiMode] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Strictly use path-based detection: /ar-sa or /en-sa
    const isSaudiPath = pathname.startsWith('/ar-sa') || pathname.startsWith('/en-sa');
    setIsSaudiMode(isSaudiPath);
  }, [pathname]);

  const displayedIndustries = isSaudiMode
    ? industries.filter(ind => ["healthcare", "insurance", "retail"].includes(ind.id))
    : industries.filter(ind => !["collections", "utilities"].includes(ind.id));

  const [activeIndustry, setActiveIndustry] = useState(displayedIndustries[0]);

  // Update active industry if filtered industries change
  useEffect(() => {
    setActiveIndustry(displayedIndustries[0]);
  }, [isSaudiMode]);

  const [activeUseCase, setActiveUseCase] = useState(useCases[0]);
  const [workflowStep, setWorkflowStep] = useState(0);

  const workflowSteps = [
    { label: "Verify customer identity", status: "complete" },
    { label: "Check eligibility using shared info", status: "complete" },
    { label: "Confirm customer information", status: "active" },
    { label: "Update CRM with call outcome", status: "pending" },
    { label: "Send confirmation message", status: "pending" },
  ];

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-50" />

      <div className="container-custom relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-4 inline-flex">
            <Zap className="w-3.5 h-3.5" />
            Interactive Demo
          </span>
          <h2 className="heading-xl text-foreground mb-4">
            Experience the Agent
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Choose your industry, use case, and interaction type to try a real conversation
          </p>
        </motion.div>

        {/* Industry Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wide">
            Select Industry
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {displayedIndustries.map((industry, idx) => (
              <motion.button
                key={industry.id}
                onClick={() => setActiveIndustry(industry)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all duration-300 ${activeIndustry.id === industry.id
                  ? "bg-foreground text-background border-foreground shadow-lg"
                  : "bg-card border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground hover:bg-secondary/50"
                  }`}
              >
                <industry.icon className={`w-7 h-7 transition-transform duration-300 group-hover:scale-110 ${activeIndustry.id === industry.id ? "text-background" : ""
                  }`} />
                <span className="text-sm font-medium text-center">{industry.name}</span>
                {activeIndustry.id === industry.id && (
                  <motion.div
                    layoutId="activeIndustry"
                    className="absolute inset-0 rounded-xl border-2 border-foreground"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Main Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-12 gap-6"
          >
            {/* Left Panel - Workflow Visualization */}
            <div className="lg:col-span-4 card-elevated p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-foreground">From Call to Action in Seconds</span>
              </div>

              <div className="mb-6">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Workflows</p>
                <p className="text-sm text-primary font-medium">Verifying details</p>
              </div>

              {/* Workflow Steps */}
              <div className="space-y-3">
                {workflowSteps.map((step, idx) => (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`flex items-start gap-3 p-3 rounded-lg transition-all ${step.status === "active"
                      ? "bg-primary/10 border border-primary/20"
                      : step.status === "complete"
                        ? "bg-secondary/50"
                        : "opacity-50"
                      }`}
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${step.status === "complete"
                      ? "bg-foreground text-background"
                      : step.status === "active"
                        ? "bg-primary/20 border-2 border-primary"
                        : "bg-border"
                      }`}>
                      {step.status === "complete" && <Check className="w-3 h-3" />}
                      {step.status === "active" && <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />}
                    </div>
                    <span className={`text-sm ${step.status === "pending" ? "text-muted-foreground" : "text-foreground"}`}>
                      {step.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Center Panel - Customer Profile & Insights */}
            <div className="lg:col-span-4 space-y-6">
              {/* Customer Profile Card */}
              <div className="card-elevated p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Customer Profile</span>
                  <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">Fetched</span>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Name", value: "Ahmed Al-Rashid" },
                    { label: "Phone Number", value: "+971 50 XXX XXXX" },
                    { label: "Account Type", value: activeIndustry.name },
                    { label: "Status", value: "Active" },
                    { label: "Preferred Language", value: "Arabic / English" },
                  ].map((item, idx) => (
                    <div key={item.label} className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insights Card */}
              <div className="card-elevated p-6 rounded-xl bg-gradient-to-br from-secondary/80 to-secondary/20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Zap className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Analyzing Insights…</span>
                </div>
                <div className="space-y-3">
                  {activeIndustry.solutions.slice(0, 2).map((insight, idx) => (
                    <p key={idx} className="text-sm text-foreground/80 leading-relaxed">
                      {insight}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Panel - Metrics & Performance */}
            <div className="lg:col-span-4 space-y-6">
              {/* Performance Metrics */}
              <div className="card-elevated p-6 rounded-xl">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-4 block">
                  Agent Performance
                </span>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  {activeIndustry.metrics.map((metric, idx) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="text-center p-4 rounded-xl bg-secondary/50 border border-border"
                    >
                      <p className="text-2xl font-bold text-foreground mb-1">{metric.value}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{metric.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Conversation Stages */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Conversation stages</p>
                  <div className="flex flex-wrap gap-2">
                    {["Greeting", "Verification", "Resolution", "Confirmation"].map((stage, idx) => (
                      <span
                        key={stage}
                        className={`text-xs px-3 py-1.5 rounded-full ${idx < 2 ? "bg-foreground text-background" : "bg-secondary text-muted-foreground"
                          }`}
                      >
                        {stage}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <p className="text-sm text-foreground/80 italic mb-3 leading-relaxed">
                    "{activeIndustry.testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center">
                      <span className="text-xs font-semibold">{activeIndustry.testimonial.author.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{activeIndustry.testimonial.author}</p>
                      <p className="text-xs text-muted-foreground">{activeIndustry.testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3">
                {(() => {
                  const regionalPrefix = pathname.startsWith("/ar-sa") ? "/ar-sa" : pathname.startsWith("/en-sa") ? "/en-sa" : "";
                  return (
                    <Link
                      href={`${regionalPrefix}/solutions/${activeIndustry.id}`}
                      className="btn-primary flex items-center justify-center gap-2 text-sm rounded-xl"
                    >
                      View {activeIndustry.name} Solution
                      <ArrowRight className="w-4 h-4 rtl-flip" />
                    </Link>
                  );
                })()}
                <button className="btn-secondary flex items-center justify-center gap-2 text-sm rounded-xl">
                  <Phone className="w-4 h-4" />
                  Try Live Demo
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default IndustrySwitcher;
