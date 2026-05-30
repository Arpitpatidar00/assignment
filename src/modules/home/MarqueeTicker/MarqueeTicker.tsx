"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MARQUEE_ITEMS } from "@/constants";

// Triple the items for seamless infinite scroll
const TRIPLED_ITEMS = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

export function MarqueeTicker() {
  return (
    <section className="py-6 overflow-hidden" style={{ background: "#FFFFFF" }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="marquee-track">
          {TRIPLED_ITEMS.map((item, idx) => (
            <div
              key={`marquee-${idx}-${item.brand}`}
              className="flex items-center gap-3 px-8 whitespace-nowrap"
            >
              {/* Decorative diamond */}
              <Image src="/images/common/Vector.svg" alt="separator" width={32} height={32} className="opacity-60" />
              <span
                className="text-[28px] font-bold tracking-tight"
                style={{
                  background: "var(--gradient-sky)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {item.brand}
              </span>
              <Image src="/images/common/Vector.svg" alt="separator" width={18} height={18} className="opacity-60" />
              <span className="text-[28px] font-medium text-[#1a1a2e]">
                {item.text}
              </span>
              <span className="text-[28px]">{item.emoji}</span>
              <span className="text-[28px] font-medium text-[#1a1a2e]">
                {item.suffix}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
