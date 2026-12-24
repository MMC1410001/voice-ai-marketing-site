"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Calendar, Download } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { industries } from "@/data/mockData";
import { useParams } from "next/navigation";

export default function IndustryDetail() {
  const params = useParams();
  const industryId = params.industry as string;
  const industry = industries.find((i) => i.id === industryId) || industries[0];

  return (
    <Layout>
      <section className="section-padding bg-hero-gradient">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <industry.icon className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="heading-lg">{industry.name}</h1>
                <p className="text-muted-foreground">{industry.shortDesc}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary flex items-center gap-2">Try Live Demo</button>
              <button className="btn-outline flex items-center gap-2"><Calendar className="w-4 h-4" /> Schedule Demo</button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="glass-card p-8">
              <h2 className="text-xl font-semibold text-destructive mb-6">The Challenge</h2>
              <ul className="space-y-4">
                {industry.problems.map((problem) => (
                  <li key={problem} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-destructive mt-1">×</span>{problem}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-8">
              <h2 className="text-xl font-semibold text-primary mb-6">How Acmevoice Solves It</h2>
              <ul className="space-y-4">
                {industry.solutions.map((solution) => (
                  <li key={solution} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />{solution}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-custom text-center">
          <h2 className="heading-md mb-12">Real Results</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {industry.metrics.map((metric) => (
              <div key={metric.label} className="glass-card p-8">
                <p className="text-4xl font-bold gradient-text mb-2">{metric.value}</p>
                <p className="text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 glass-card p-6 max-w-2xl mx-auto">
            <p className="text-lg italic text-foreground mb-4">"{industry.testimonial.quote}"</p>
            <p className="text-sm text-muted-foreground">— {industry.testimonial.author}, {industry.testimonial.role}, {industry.testimonial.company}</p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="heading-md mb-6">Ready to Transform Your {industry.name} Operations?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="btn-primary flex items-center gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></button>
            <button className="btn-outline flex items-center gap-2"><Download className="w-4 h-4" /> Download Guide</button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
