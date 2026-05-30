"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { CASE_STUDY_CARDS } from "@/constants";

export function CaseStudiesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = useCallback(
    () => setCurrentIndex((prev) => (prev + 1) % CASE_STUDY_CARDS.length),
    []
  );

  const handlePrev = useCallback(
    () => setCurrentIndex((prev) => (prev - 1 + CASE_STUDY_CARDS.length) % CASE_STUDY_CARDS.length),
    []
  );

  const handleDotClick = useCallback(
    (index: number) => setCurrentIndex(index),
    []
  );

  return (
    <section className="section-dark py-24 relative overflow-hidden">
      <div className="w-full max-w-[1440px] px-[40px] mx-auto relative z-10 flex flex-col gap-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <h2 className="heading-section text-center m-0">Our Case Studies</h2>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative w-full flex justify-center items-center mt-10 py-4 h-[460px]">

          {CASE_STUDY_CARDS.map((card, index) => {
            const isActive = index === currentIndex;
            const isLeft = index === (currentIndex - 1 + CASE_STUDY_CARDS.length) % CASE_STUDY_CARDS.length;
            const isRight = index === (currentIndex + 1) % CASE_STUDY_CARDS.length;

            // Calculate styles based on position
            let zIndex = 0;
            let opacity = 0;
            let scale = 0.85;
            let translateX = "0%";

            if (isActive) {
              zIndex = 10;
              opacity = 1;
              scale = 1;
              translateX = "0%";
            } else if (isLeft) {
              zIndex = 0;
              opacity = 0.4;
              scale = 0.85;
              translateX = "-15%";
            } else if (isRight) {
              zIndex = 0;
              opacity = 0.4;
              scale = 0.85;
              translateX = "15%";
            } else {
              zIndex = -1;
              opacity = 0;
              scale = 0.8;
              translateX = "0%";
            }

            return (
              <motion.div
                key={card.id}
                initial={false}
                animate={{
                  zIndex,
                  opacity,
                  scale,
                  x: translateX
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`absolute left-0 right-0 mx-auto w-full max-w-[850px] bg-[#01141B] rounded-[18px] p-6 flex-col md:flex-row gap-10 ${isActive ? 'flex' : 'hidden md:flex pointer-events-none'}`}
              >
                {/* Image Side */}
                <div className="w-full md:w-1/2 bg-[#0A1633] rounded-[12px] min-h-[340px] relative overflow-hidden flex items-center justify-center">
                  <Image
                    src="/images/InsightsSection/Frame 55.png"
                    alt="Case Study Image"
                    fill
                    className="object-contain p-8"
                  />
                </div>

                {/* Content Side */}
                <div className="w-full md:w-1/2 flex flex-col justify-between py-6 pr-4">
                  <div className="flex flex-col gap-5">
                    <span
                      className="text-[12px] text-[#2490BB] uppercase tracking-wider"
                      style={{ fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace" }}
                    >
                      GETTING STARTED
                    </span>

                    <h3 className="text-[32px] font-medium text-[#E9F4F9] leading-[120%] tracking-tight">
                      {card.title}
                    </h3>

                    {/* Zoomerr Logo & Text */}
                    <div className="flex items-center gap-2 mt-4">
                      <div className="w-6 h-6 rounded-full bg-[#586E84] flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#01141B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="#01141B"></polygon>
                        </svg>
                      </div>
                      <span className="text-[#586E84] font-bold text-[15px]" style={{ fontFamily: "var(--font-roboto), 'Roboto', sans-serif" }}>
                        {card.company}
                      </span>
                    </div>
                  </div>

                  <button
                    className="mt-10 btn-outline--dark btn-outline--sm w-full text-[11px] uppercase tracking-wider transition-colors hover:bg-white/5"
                    style={{
                      fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
                      color: "#586E84",
                      padding: "10px",
                      borderRadius: "8px",
                      border: "1px solid rgba(88, 110, 132, 0.4)",
                    }}
                  >
                    READ MORE
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Controls and View All */}
        <div className="w-full max-w-[850px] mx-auto flex items-center justify-between mt-6">
          {/* Spacer to perfectly center the pagination */}
          <div className="w-[120px] hidden md:block"></div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-6 mx-auto md:mx-0">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-[#00B4FD] flex items-center justify-center text-[#00B4FD] hover:bg-[#00B4FD]/10 transition-colors z-20 cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-3 z-20">
              {CASE_STUDY_CARDS.map((_, index) => (
                <div
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${index === currentIndex ? 'w-8 bg-[#00B4FD]' : 'w-2 border border-[#586E84] hover:bg-white/10'}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-[#00B4FD] flex items-center justify-center text-[#00B4FD] hover:bg-[#00B4FD]/10 transition-colors z-20 cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* View All Link */}
          <a
            href="#"
            className="flex items-center gap-2 text-[#00B4FD] text-[12px] uppercase font-bold tracking-widest hover:text-[#00B4FD]/80 transition-colors group w-[120px] justify-end hidden md:flex"
            style={{ fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace" }}
          >
            <span><span className="underline underline-offset-4 decoration-1">VIEW</span> ALL</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile View All */}
        <div className="flex justify-center md:hidden mt-4">
          <a
            href="#"
            className="flex items-center gap-2 text-[#00B4FD] text-[12px] uppercase font-bold tracking-widest hover:text-[#00B4FD]/80 transition-colors group"
            style={{ fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace" }}
          >
            <span><span className="underline underline-offset-4 decoration-1">VIEW</span> ALL</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}
