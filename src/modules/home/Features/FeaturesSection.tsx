"use client";

import { motion } from "framer-motion";
import { FEATURES_LEFT, FEATURES_RIGHT } from "@/constants";
import { Check } from "lucide-react";

export function FeaturesSection() {
  return (
    <section className="section-dark py-24 relative">
      <div className="section-container">
        <div className="flex gap-16 items-start">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex-1 flex flex-col gap-10"
          >
            <h2 className="heading-section max-w-[560px]">
              Run a more efficient, flexible, and digitally connected core banking system
            </h2>

            <div className="flex flex-col gap-6">
              <p className="body-text text-[#E9F4F9] font-medium">
                What you will get:
              </p>

              <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                {/* Left column */}
                <div className="flex flex-col gap-4">
                  {FEATURES_LEFT.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-0.5 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background: "var(--gradient-sky)" }}>
                        <Check size={12} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="body-text text-[#E9F4F9]/80">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Right column */}
                <div className="flex flex-col gap-4">
                  {FEATURES_RIGHT.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: (idx + FEATURES_LEFT.length) * 0.08 }}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-0.5 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background: "var(--gradient-sky)" }}>
                        <Check size={12} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="body-text text-[#E9F4F9]/80">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <div className="relative w-[280px] h-[480px]">
              <div
                className="absolute inset-0 rounded-[16px]"
                style={{
                  border: "1.05px solid transparent",
                  backgroundImage: "var(--gradient-sky)",
                  backgroundOrigin: "border-box",
                  backgroundClip: "border-box",
                  mask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
                  WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
              <div className="absolute inset-[6px] rounded-[12px] overflow-hidden">
                <div
                  className="w-full h-full"
                  style={{
                    background: "linear-gradient(180deg, #0d1b33 0%, #142244 50%, #0d1b33 100%)",
                  }}
                />
              </div>
              <div
                className="absolute bottom-0 left-[6px] right-[6px] h-[60%] rounded-b-[12px] rounded-t-[5px]"
                style={{
                  border: "1.05px solid transparent",
                  backgroundImage: "var(--gradient-sky)",
                  backgroundOrigin: "border-box",
                  backgroundClip: "border-box",
                  mask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
                  WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
