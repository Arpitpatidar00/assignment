"use client";

import { motion } from "framer-motion";
import { TrustedLogos } from "../TrustedLogos";

export function HeroSection() {
  return (
    <div className="flex flex-col z-10 relative ">
      <div className="flex flex-col gap-[52px]">
        {/* Text Frame */}
        <div className="flex flex-col gap-[20px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1
              className="text-white"
              style={{
                fontFamily: "var(--font-archivo), 'Archivo', sans-serif",
                fontWeight: 500,
                fontSize: "67px",
                lineHeight: "115%",
                letterSpacing: "-0.01em",
              }}
            >
              The new foundation
              <br />
              of modern banking
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            <p className="text-[#E9F4F9]/80 text-[18px] leading-[150%] max-w-[420px]" style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}>
              We drive innovation and growth, provide seamless
              <br />
              customer experience and operational excellence
            </p>
          </motion.div>
        </div>

        {/* Buttons Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="flex items-center gap-[24px] mt-4"
        >
          <button className="text-white uppercase cursor-pointer rounded-[10px]"
            style={{
              fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
              fontSize: "13px",
              background: "linear-gradient(90deg, #00B4FD 0%, #003ACE 100%)",
              padding: "16px 48px",
              boxShadow: "0px 8px 20px rgba(0, 58, 206, 0.3)",
            }}
          >
            REQUEST DEMO
          </button>
          <button className="text-white uppercase cursor-pointer border rounded-[10px] border-[#E9F4F9]"
            style={{
              fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
              fontSize: "13px",
              padding: "16px 54px",
            }}
          >
            CONTACT US
          </button>
        </motion.div>
      </div>

      <TrustedLogos />
    </div>
  );
}
