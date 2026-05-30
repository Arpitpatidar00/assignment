"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";
import { COMPLIANCE_FEATURES } from "@/constants";
import { PaperlessCTA } from "../CTA";
import { LearnMoreLink } from "@/components/LearnMoreLink";

const PHONE_IMAGES = [
  "/images/BankSection/iPhone 13 Pro (1).png",
  "/images/BankSection/iPhone 13 Pro.png",
  "/images/BankSection/iPhone-13-Pro-Front.png"
];

export function DigitalBankingSection() {
  return (
    <section className="relative overflow-hidden py-24 bg-[#E9F4F9]">
      {/* Background Watermark relative to section */}
      <div className="absolute top-[150px] left-[-50px] w-[600px] pointer-events-none select-none z-0">
        <Image
          src="/images/BankSection/Vector.svg"
          alt="Watermark"
          width={600}
          height={600}
          className="w-full h-auto opacity-80"
        />
      </div>

      {/* Center Top N7 Watermark */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] pointer-events-none select-none z-0">
        <Image
          src="/images/BankSection/N7.svg"
          alt="N7 Center Watermark"
          width={800}
          height={800}
          className="w-full h-auto opacity-80"
        />
      </div>

      <div className="w-full max-w-[1440px] px-[40px] mx-auto relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-16 pt-10">

        {/* LEFT SECTION (Sticky) */}
        <div className="w-full lg:w-[40%] relative">
          <div className="lg:sticky lg:top-32 flex flex-col gap-6 relative">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="flex flex-col gap-6 relative z-10"
            >
              <div className="flex flex-col gap-4">
                <h2 className="text-[48px] font-medium leading-[110%] tracking-tight text-[#000D12] max-w-[400px]">
                  Digital banking out-of-the-box
                </h2>
                <p className="body-text text-[#000D12]/70 max-w-[360px]">
                  N7 helps your financial institution improve the client experience,
                  automate and optimize procedures
                </p>
              </div>

              <button className="text-white bg-[#00B4FD] hover:bg-[#003ACE] transition-colors rounded-[8px] font-bold text-[12px] uppercase px-8 py-3 w-fit" style={{ fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace", letterSpacing: "1px" }}>
                REQUEST DEMO
              </button>
              <LearnMoreLink />
            </motion.div>
          </div>
        </div>

        {/* RIGHT SECTION (Scrolling List) */}
        <div className="w-full lg:w-[60%] flex flex-col gap-24 relative z-20 pb-32">

          {/* Bottom Watermark */}
          <div className="absolute bottom-0 right-0 w-[300px] pointer-events-none select-none z-[-1]">
            <Image
              src="/images/BankSection/7.svg"
              alt="Background Watermark 7"
              width={300}
              height={300}
              className="w-full h-auto opacity-70"
            />
          </div>

          {COMPLIANCE_FEATURES.map((feature, idx) => {
            const isReverse = idx % 2 !== 0;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 ${isReverse ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Phone Image */}
                <div className="w-full lg:w-1/2 flex justify-center flex-shrink-0">
                  <div className="relative w-[280px] h-[580px] lg:w-[320px] lg:h-[650px] drop-shadow-2xl">
                    <Image src={PHONE_IMAGES[idx]} alt={feature.title} fill className="object-contain" />
                  </div>
                </div>

                {/* Text Content */}
                <div className="w-full lg:w-1/2 flex flex-col gap-5">
                  <h3 className="text-[22px] font-bold text-[#000D12] leading-[130%]">
                    {feature.title}
                  </h3>
                  <p className="text-[15px] leading-[160%] text-[#000D12]/70 max-w-[320px]">
                    {feature.description}
                  </p>
                  <div className="flex flex-col gap-3 mt-1">
                    {feature.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-3">
                        <div className="w-[20px] h-[20px] rounded-full flex-shrink-0 flex items-center justify-center bg-[#00B4FD]">
                          <Check size={12} className="text-white" strokeWidth={3} />
                        </div>
                        <span className="text-[#000D12]/70 text-[15px] font-medium">
                          {bullet}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
      <PaperlessCTA DarkBg={false} />

    </section>
  );
}
