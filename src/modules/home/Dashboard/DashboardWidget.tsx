"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function DashboardWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
      className="relative flex items-center justify-center"
    >
      <Image
        src="/images/Frame 114.png"
        alt="Dashboard Preview"
        width={750}
        height={377}
        className="w-[750px] max-w-none object-contain drop-shadow-2xl"
        priority
      />
    </motion.div>
  );
}
