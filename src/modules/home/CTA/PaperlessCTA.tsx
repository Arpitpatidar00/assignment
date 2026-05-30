"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PaperlessCTAProps {
  DarkBg?: boolean;
}

export function PaperlessCTA({ DarkBg = true }: PaperlessCTAProps) {
  return (
    <section className={DarkBg ? "section-dark py-16" : "py-16"}>
      <div className="w-full max-w-[1440px] px-[40px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[27px] px-16 py-[130px]"
          style={{
            background: "linear-gradient(99.21deg, #031E2A -12.22%, #000D12 59.26%)",
            border: "none",
          }}
        >
          {/* CB7 Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 opacity-80">
            <Image
              src="/images/common/CB7.svg"
              alt="CB7 Watermark"
              width={1000}
              height={600}
              className="w-[1000px] max-w-none opacity-80"
              style={{
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 90%)",
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 90%)"
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 w-full">
            <div className="flex flex-col gap-4 max-w-[560px]">
              <h2 className="heading-section">
                Take the full advantage of going paper-less now.
              </h2>
              <p className="body-text text-[#E9F4F9]/80 max-w-[480px]">
                CB7 helps your financial institution improve the client experience, automate
                and optimize procedures, simplify banking operations
              </p>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <button className="btn-outline">Contact Us</button>
              <button className="btn-sky">REQUEST DEMO</button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
