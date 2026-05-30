"use client";

import { motion } from "framer-motion";
import { SOLUTIONS } from "@/constants";
import Image from "next/image";
import type { Solution } from "@/types";
import { LearnMoreLink } from "@/components/LearnMoreLink";

export function SolutionsSection() {
  return (
    <section className="section-dark relative pb-32">
      <div className="w-full max-w-[1440px] px-[40px] mx-auto relative z-10 pt-20">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-24 w-full">
          {/* Left Title & CTA */}
          <div className="w-full lg:w-[400px] flex flex-col items-start gap-8 flex-shrink-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-[36px]"
            >
              <h2 className="text-white max-w-[340px]" style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif", fontWeight: 400, fontSize: "40px", lineHeight: "115%", letterSpacing: "-0.01em" }}>
                All of our solutions are
                <br />
                tailor-made to your needs
              </h2>
              <button className="text-white uppercase cursor-pointer"
                style={{
                  fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
                  fontSize: "12px",
                  padding: "16px 36px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255, 255, 255, 0.4)",
                  background: "transparent",
                  width: "fit-content"
                }}
              >
                REQUEST DEMO
              </button>
            </motion.div>
          </div>

          {/* Right Solutions Grid */}
          <div className="w-full flex flex-col md:flex-row gap-[40px] md:gap-[50px]">
            {/* Column 1 */}
            <div className="flex flex-col gap-[40px] w-full md:w-1/2">
              <SolutionCard solution={SOLUTIONS[0]} index={0} />
              <SolutionCard solution={SOLUTIONS[2]} index={2} />
              <SolutionCard solution={SOLUTIONS[4]} index={4} />
            </div>
            {/* Column 2 */}
            <div className="flex flex-col gap-[40px] w-full md:w-1/2 md:-mt-6">
              <SolutionCard solution={SOLUTIONS[1]} index={1} />
              <SolutionCard solution={SOLUTIONS[3]} index={3} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SolutionCardProps {
  solution: Solution;
  index: number;
}

function SolutionCard({ solution, index }: SolutionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col gap-[16px] group cursor-pointer"
    >
      <div className="w-10 h-10 flex items-center justify-center opacity-80 mb-2">
        <Image src={solution.icon} alt={solution.title} width={32} height={32} />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-[#E9F4F9] text-[20px] font-medium" style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}>
          {solution.title}
        </h3>
        {solution.tag && (
          <span className="text-[#94A3B8] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border border-[#94A3B8]/30">
            {solution.tag}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="body-text text-[16px] text-[#E9F4F9]/70 line-clamp-4">
        {solution.description}
      </p>

      {/* Learn More */}
      <LearnMoreLink className="mt-auto capitalize text-[18px] font-medium" />
    </motion.div>
  );
}
