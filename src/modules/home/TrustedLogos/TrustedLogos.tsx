"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function TrustedLogos() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.8 }}
      className="mt-[250px]"
    >
      <p className="text-[#E9F4F9] text-[14px] font-medium opacity-80 mb-[16px]" style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}>
        Trusted By:
      </p>

      <div className="flex items-center gap-[24px] opacity-70">
        <div className="flex items-center gap-[6px]">
          <Image src="/icons/Vector.svg" alt="SHELLS Icon" width={18} height={18} className="object-contain opacity-60" />
          <span className="text-[#586E84] text-[13px] font-bold">SHELLS</span>
        </div>
        <div className="flex items-center gap-[6px]">
          <Image src="/icons/Group 45.svg" alt="SmartFinder Icon" width={18} height={18} className="object-contain opacity-60" />
          <span className="text-[#586E84] text-[13px] font-bold">SmartFinder</span>
        </div>
        <div className="flex items-center gap-[6px]">
          <Image src="/icons/Vector (1).svg" alt="Zoomerr Icon" width={18} height={18} className="object-contain opacity-60" />
          <span className="text-[#586E84] text-[13px] font-bold">Zoomerr</span>
        </div>
        <div className="flex items-center gap-[6px]">
          <Image src="/icons/Group 46.svg" alt="ArtVenue Icon" width={18} height={18} className="object-contain opacity-60" />
          <span className="text-[#586E84] text-[13px] font-bold">ArtVenue</span>
        </div>
        <div className="flex items-center gap-[6px]">
          <Image src="/icons/Group 47.svg" alt="kontrastr Icon" width={18} height={18} className="object-contain opacity-60" />
          <span className="text-[#586E84] text-[13px] font-bold">kontrastr</span>
        </div>
        <div className="flex items-center gap-[6px]">
          <Image src="/icons/Vector (2).svg" alt="WAVES MARATHON Icon" width={18} height={18} className="object-contain opacity-60" />
          <div className="flex items-center gap-1">
            <span className="text-[#586E84] text-[13px] font-bold tracking-[0.05em]">WAVES</span>
            <span className="text-[#586E84] text-[9px] font-medium tracking-[0.05em]">MARATHON</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
