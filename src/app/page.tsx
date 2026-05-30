"use client";

import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";
import {
  HeroSection,
  DashboardWidget,
  SolutionsSection,
  CoreBankingSection,
  PaperlessCTA,
  DigitalBankingSection,
  MarqueeTicker,
  CaseStudiesSection,
  InsightsSection,
  FinalCTA,
} from "@/modules/home";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      <main>
        {/* ──── Section 1: Hero ──── */}
        <section className="section-dark min-h-screen flex items-center justify-center relative overflow-hidden pt-30 pb-16">
          {/* Main 1440px Container */}
          <div className="w-full max-w-[1440px] px-[40px] relative z-10 flex items-center justify-between gap-10">
            {/* Background Glow (Ellipse 1) */}
            <div
              className="absolute pointer-events-none"
              style={{
                width: "400px",
                height: "400px",
                right: "10%",
                top: "50%",
                transform: "translateY(-50%)",
                background: "linear-gradient(167deg, rgba(0, 180, 253, 1) 0%, rgba(0, 58, 206, 1) 100%)",
                filter: "blur(100px)",
                opacity: 0.5,
              }}
            />

            {/* Left: Hero Content */}
            <div className="relative z-10 flex-shrink-0">
              <HeroSection />
            </div>

            {/* Right: Dashboard Widget Container */}
            <div className="relative z-10 flex-shrink-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <DashboardWidget />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ──── Section 2: Solutions Grid ──── */}
        <SolutionsSection />

        {/* ──── Section 3: Core Banking CB7 (Includes Features) ──── */}
        <CoreBankingSection />

        {/* ──── Section 5: Paper-less CTA ──── */}
        <PaperlessCTA />

        {/* ──── Section 6: Marquee Ticker ──── */}
        <MarqueeTicker />

        {/* ──── Section 7: Digital Banking Showcase ──── */}
        <DigitalBankingSection />

        {/* ──── Section 8: Insights / Blog ──── */}
        <InsightsSection />

        {/* ──── Section 9: Case Studies ──── */}
        <CaseStudiesSection />

        {/* ──── Section 10: Final CTA ──── */}
        <FinalCTA />
      </main>

      {/* ──── Footer ──── */}
      <Footer />
    </>
  );
}
