"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { resources } from "@/data/mockData";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Search, FileText, Video, BookOpen, Wrench, Play, ArrowRight, Clock, Sparkles, TrendingUp, Layers } from "lucide-react";

export default function Resources() {
  const [activeType, setActiveType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const types = ["all", "Introduction", "Strategy", "Architecture"];
  const icons: Record<string, any> = {
    "Introduction": Sparkles,
    "Strategy": TrendingUp,
    "Architecture": Layers,
    "Video": Video,
    "Case Study": FileText
  };

  const filtered = resources.filter((resource) => {
    const matchesType = activeType === "all" || resource.type === activeType;
    const matchesSearch =
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const pathname = usePathname();
  const regionalPrefix = pathname?.startsWith("/ar-sa") ? "/ar-sa" : pathname?.startsWith("/en-sa") ? "/en-sa" : "";

  return (
    <Layout>
      <section className="pt-24 md:pt-28 lg:pt-32 pb-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-surface-elevated" />

        <div className="container-custom text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="heading-xl mb-4 text-foreground">
              Blogs & <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-body-lg text-muted-foreground mb-8">
              Discover guides, case studies, and insights to maximize your voice AI success.
            </p>

            <div className="max-w-md mx-auto relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-6 border-b border-border bg-background/95 backdrop-blur-sm sticky top-16 md:top-18 z-40">
        <div className="container-custom">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeType === type
                  ? "bg-primary text-white shadow-md"
                  : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
              >
                {type === "all" ? "All Resources" : type}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((resource, idx) => {
              const Icon = icons[resource.type] || FileText;
              const Card = (
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer h-full"
                >
                  <div className="aspect-video bg-muted relative flex items-center justify-center overflow-hidden">
                    {resource.image ? (
                      <Image
                        src={resource.image}
                        alt={resource.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5" />
                    )}

                    {(resource.type === "Video" || resource.type === "Webinar") && (
                      <div className="relative z-10 w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm border border-white/20">
                        <Play className="w-6 h-6 text-primary ml-1" />
                      </div>
                    )}

                    {!resource.image && resource.type !== "Video" && resource.type !== "Webinar" && (
                      <Icon className="w-12 h-12 text-primary/60 group-hover:text-primary transition-colors" />
                    )}

                    {resource.duration && (
                      <div className="absolute bottom-3 right-3 px-2 py-1 bg-background/90 rounded-lg text-xs text-foreground flex items-center gap-1 z-10">
                        <Clock className="w-3 h-3" />
                        {resource.duration}
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {resource.type}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {resource.industry}
                      </span>
                    </div>

                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {resource.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {resource.summary}
                    </p>

                    <button className="text-sm text-primary font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                      {resource.type === "Video" || resource.type === "Webinar" ? "Watch" : "Read"}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.article>
              );

              return resource.slug ? (
                <Link key={resource.title} href={`${regionalPrefix}/resources/${resource.slug}`} className="block h-full">
                  {Card}
                </Link>
              ) : (
                <div key={resource.title}>{Card}</div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No resources found for this category.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
