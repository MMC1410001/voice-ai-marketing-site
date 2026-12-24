import { motion } from "framer-motion";
import { Clock, DollarSign, ThumbsUp, CheckCircle, Phone, Calendar } from "lucide-react";
import { comparisonMetrics } from "@/data/mockData";

const ComparisonSection = () => {
  const metrics = [
    { label: "Response Time", traditional: comparisonMetrics.traditional.responseTime, acmevoice: comparisonMetrics.acmevoice.responseTime, icon: Clock },
    { label: "Call Duration", traditional: comparisonMetrics.traditional.callDuration, acmevoice: comparisonMetrics.acmevoice.callDuration, icon: Phone },

    { label: "Satisfaction", traditional: comparisonMetrics.traditional.satisfaction, acmevoice: comparisonMetrics.acmevoice.satisfaction, icon: ThumbsUp },
    { label: "First Contact Resolution", traditional: comparisonMetrics.traditional.firstContact, acmevoice: comparisonMetrics.acmevoice.firstContact, icon: CheckCircle },
    { label: "Availability", traditional: comparisonMetrics.traditional.availability, acmevoice: comparisonMetrics.acmevoice.availability, icon: Calendar },
  ];

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Tech-savvy background with gradient lights */}
      <div className="absolute inset-0">
        {/* Gradient light effects - enhanced for light mode */}
        <div
          className="absolute top-20 left-1/4 w-80 h-80 rounded-full opacity-[0.15] dark:opacity-[0.15] blur-3xl"
          style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-10 right-1/4 w-64 h-64 rounded-full opacity-[0.12] dark:opacity-[0.12] blur-3xl"
          style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }}
        />
        {/* Additional light mode enhancement */}
        <div
          className="absolute top-10 right-10 w-56 h-56 rounded-full opacity-[0.09] dark:opacity-[0.06] blur-3xl"
          style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
        />
        {/* Circuit-like lines */}
        <div className="absolute top-0 left-1/4 w-px h-20 bg-gradient-to-b from-primary/20 to-transparent" />
        <div className="absolute top-20 left-1/4 w-16 h-px bg-gradient-to-r from-primary/20 to-transparent" />
        <div className="absolute bottom-0 right-1/3 w-px h-24 bg-gradient-to-t from-primary/15 to-transparent" />
        <div className="absolute bottom-24 right-1/3 w-20 h-px bg-gradient-to-l from-primary/15 to-transparent" />
        {/* Minimal dots */}
        <div className="absolute top-1/4 left-1/2 w-1 h-1 bg-primary/20 rounded-full" />
        <div className="absolute bottom-1/3 left-1/5 w-1.5 h-1.5 bg-primary/10 rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-0.5 h-0.5 bg-primary/25 rounded-full" />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/98 to-background" />
      </div>

      {/* Subtle accent lines */}
      <div
        className="absolute top-0 left-0 w-full h-[1px]"
        style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--primary) / 0.25), transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-full h-[1px]"
        style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--primary) / 0.25), transparent)' }}
      />

      <div className="container-custom relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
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
              Performance Metrics
            </span>
          </motion.div>

          <h2 className="heading-lg text-foreground mb-4">
            See It Live: <span className="gradient-text">AI vs Human</span> Comparison
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear the difference between traditional customer support and Acmevoice voice agents in real time.
          </p>
        </motion.div>

        {/* Audio Comparison Boxes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto"
        >
          {/* Human Agent Audio */}
          <div className="p-4 rounded-xl border bg-card/95 border-border/70 shadow-sm backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <Phone className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-foreground font-medium text-sm">Human Agent</h3>
                <p className="text-muted-foreground text-xs">Traditional service</p>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-3 mb-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive"></div>
                </div>
                <span className="text-muted-foreground text-xs">Sample Call</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                  <div className="w-0 h-0 border-l-[5px] border-l-muted-foreground border-y-[3px] border-y-transparent ml-0.5"></div>
                </button>
                <div className="flex-1 h-1 bg-muted-foreground/20 rounded-full">
                  <div className="w-1/3 h-full bg-muted-foreground/50 rounded-full"></div>
                </div>
                <span className="text-muted-foreground text-xs">2:45</span>
              </div>
            </div>
            <div className="text-muted-foreground text-xs">
              "Please hold while I transfer you..."
            </div>
          </div>

          {/* AI Agent Audio */}
          <div className="p-4 rounded-xl border bg-card/95 border-primary/40 shadow-md backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-primary/10">
                <div className="w-4 h-4 rounded-full bg-primary"></div>
              </div>
              <div>
                <h3 className="text-foreground font-medium text-sm">Acmevoice</h3>
                <p className="text-muted-foreground text-xs">AI voice agent</p>
              </div>
            </div>
            <div className="rounded-lg p-3 mb-3 bg-primary/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center bg-primary/15">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                </div>
                <span className="text-muted-foreground text-xs">Sample Call</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-6 h-6 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity bg-primary/20">
                  <div className="w-0 h-0 border-l-[5px] border-y-[3px] border-y-transparent ml-0.5 border-l-primary-foreground"></div>
                </button>
                <div className="flex-1 h-1 bg-primary/15 rounded-full">
                  <div className="w-2/3 h-full rounded-full bg-primary"></div>
                </div>
                <span className="text-muted-foreground text-xs">0:45</span>
              </div>
            </div>
            <div className="text-muted-foreground text-xs">
              "I can help you right away..."
            </div>
          </div>
        </motion.div>

        {/* Compact Metrics Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="rounded-2xl p-6 border bg-card/95 border-border/70 shadow-lg backdrop-blur-sm">
            {/* Header row */}
            <div className="grid grid-cols-3 gap-4 mb-4 pb-3 border-b border-border/60">
              <div className="text-sm text-muted-foreground font-medium">Human</div>
              <div className="text-sm text-center font-medium text-foreground">Metric</div>
              <div className="text-sm text-right font-medium text-primary">Acmevoice</div>
            </div>

            <div className="space-y-3">
              {metrics.slice(0, 4).map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="grid grid-cols-3 gap-4 items-center py-2"
                >
                  <div className="text-muted-foreground text-sm">
                    {metric.traditional}
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <metric.icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground text-sm">{metric.label}</span>
                  </div>
                  <div className="text-right">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30"
                    >
                      {metric.acmevoice}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonSection;

