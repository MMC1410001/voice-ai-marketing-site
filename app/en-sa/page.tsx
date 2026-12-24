"use client";

import { useState } from "react";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import IndustryShowcase from "@/components/home/IndustryShowcase";
import ProcessSection from "@/components/home/ProcessSection";
import EmpathySection from "@/components/home/EmpathySection";
import ComparisonSection from "@/components/home/ComparisonSection";
import IntegrationsSection from "@/components/home/IntegrationsSection";
import FAQSection from "@/components/home/FAQSection";

import AdminShowcase from "@/components/home/AdminShowcase";
import LiveDemoModal from "@/components/home/LiveDemoModal";

export default function SaudiEnglishHome() {
    const [isDemoOpen, setIsDemoOpen] = useState(false);

    return (
        <Layout>
            <HeroSection />
            <IndustryShowcase />
            <ProcessSection />
            <EmpathySection />
            {/* <ComparisonSection /> */}
            <IntegrationsSection />
            <FAQSection />
            <AdminShowcase />
            <LiveDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
        </Layout>
    );
}
