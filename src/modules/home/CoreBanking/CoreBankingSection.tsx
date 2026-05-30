"use client";

import { motion } from "framer-motion";
import { FEATURES_LEFT, FEATURES_RIGHT } from "@/constants";
import { LaptopMockup } from "@/components/LaptopMockup";
import { LearnMoreLink } from "@/components/LearnMoreLink";
import { FeatureChecklist } from "@/components/FeatureChecklist";

export function CoreBankingSection() {
  return (
    <section className="section-dark relative overflow-hidden">
      {/* CB7 Watermark */}
      <div className="absolute top-[20%] left-0 -translate-y-1/2 pointer-events-none select-none z-0">
        <svg
          width="800"
          height="500"
          viewBox="0 0 800 500"
          style={{
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 10%, rgba(0,0,0,0) 80%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 10%, rgba(0,0,0,0) 80%)"
          }}
        >
          <defs>
            <linearGradient id="cb7-grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0, 180, 253, 0.5)" />
              <stop offset="100%" stopColor="rgba(0, 58, 206, 0.5)" />
            </linearGradient>
            <linearGradient id="cb7-grad2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="30.8%" stopColor="#02171F" />
              <stop offset="77.46%" stopColor="rgba(0, 0, 0, 0)" />
            </linearGradient>
          </defs>
          <text x="0" y="400" fontSize="400" fontFamily="var(--font-archivo), 'Archivo', sans-serif" fontWeight="500" fill="none" stroke="url(#cb7-grad1)" strokeWidth="1.5">CB7</text>
          <text x="0" y="400" fontSize="400" fontFamily="var(--font-archivo), 'Archivo', sans-serif" fontWeight="500" fill="none" stroke="url(#cb7-grad2)" strokeWidth="1.5">CB7</text>
        </svg>
      </div>

      <div className="w-full max-w-[1440px] px-[40px] mx-auto relative z-10 flex flex-col gap-24 lg:gap-40 mt-10">
        {/* ROW 1: Core Banking */}
        <div className="flex flex-col lg:flex-row items-center relative lg:min-h-[600px] w-full">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-[36px] w-full lg:w-[45%] relative z-10 pb-10 lg:pb-0"
          >
            <div className="flex flex-col gap-[16px]">
              <h2 className="text-white" style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif", fontWeight: 400, fontSize: "48px", lineHeight: "110%", letterSpacing: "-0.01em" }}>
                A complete cloud-based
                <br />
                core banking.
              </h2>
              <p className="body-text text-[#E9F4F9]/70 text-[16px] max-w-[360px] leading-relaxed">
                Faster time to market with our cloud-based core banking services
              </p>
            </div>

            <div className="flex flex-col gap-[24px]">
              <button className="text-white uppercase cursor-pointer hover:bg-[#00B4FD]/10 transition-colors"
                style={{
                  fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
                  fontSize: "12px",
                  padding: "16px 36px",
                  borderRadius: "8px",
                  width: "fit-content",
                  fontWeight: 600,
                  backgroundColor: "#0070F3",
                  border: "none"
                }}
              >
                REQUEST DEMO
              </button>

              <div className="relative w-fit">
                <LearnMoreLink />
              </div>
            </div>
          </motion.div>

          {/* Right: Laptop Mockup (Image 4) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-[50%] lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:-right-[18%] z-0"
          >
            <LaptopMockup imageSrc="/images/image 4.png" imageAlt="AML Dashboard" />
          </motion.div>
        </div>

        {/* ROW 2: Features */}
        <div className="flex flex-col lg:flex-row items-center relative lg:min-h-[600px] w-full">
          {/* Left: Laptop Mockup (Image 3) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-[50%] lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:-left-[18%] z-0 order-2 lg:order-1 pt-10 lg:pt-0"
          >
            <LaptopMockup imageSrc="/images/image 3.png" imageAlt="AML Dashboard" />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-[36px] w-full lg:w-[45%] lg:ml-auto relative z-10 order-1 lg:order-2"
          >
            <h2 className="text-white max-w-[500px]" style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif", fontWeight: 400, fontSize: "32px", lineHeight: "120%", letterSpacing: "-0.01em" }}>
              Run a more efficient, flexible, and digitally connected corebanking system
            </h2>

            <div className="flex flex-col gap-6">
              <p className="text-white text-[16px] font-medium" style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}>
                What you will get:
              </p>

              <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                <FeatureChecklist features={FEATURES_LEFT} />
                <FeatureChecklist features={FEATURES_RIGHT} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
