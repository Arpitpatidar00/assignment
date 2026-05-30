"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { NAV_ITEMS } from "@/constants";

export function Navbar() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-[20px] left-0 right-0 z-50 flex justify-center w-full"
    >
      <div className="w-[980px]">
        <nav
          className="flex items-center justify-between"
          style={{
            background: "rgba(47, 47, 47, 0.7)",
            backdropFilter: "blur(15px)",
            WebkitBackdropFilter: "blur(15px)",
            borderRadius: "12px",
            padding: "12px 10px 12px 42px",
          }}
        >
          {/* Logo */}
          <motion.span
            className="text-white cursor-pointer"
            style={{
              fontFamily: "var(--font-archivo), 'Archivo', sans-serif",
              fontWeight: 500,
              fontSize: "24px",
              lineHeight: "120%",
            }}
            whileHover={{ scale: 1.02 }}
          >
            N7
          </motion.span>

          {/* Nav Links (Centered) */}
          <div className="flex items-center gap-[40px]">
            {NAV_ITEMS.map((item) => (
              <motion.a
                key={item.label}
                href="#"
                className="flex items-center gap-[6px] text-white transition-colors"
                style={{
                  fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
                  fontSize: "13px",
                  fontWeight: 400,
                  textTransform: "uppercase",
                  lineHeight: "130%",
                }}
                onMouseEnter={() => setHoveredItem(item.label)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <Image
                    src="/icons/1.svg"
                    alt="dropdown icon"
                    width={10}
                    height={6}
                    className={`transition-transform duration-200 opacity-80 ${hoveredItem === item.label ? "rotate-180" : ""
                      }`}
                  />
                )}
              </motion.a>
            ))}
          </div>

          {/* CTA (Right) */}
          <motion.button
            className="text-white uppercase cursor-pointer"
            style={{
              fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: "130%",
              padding: "10px 32px",
              borderRadius: "6px",
              border: "1px solid rgba(255, 255, 255, 0.4)",
            }}
            whileHover={{
              backgroundColor: "rgba(255,255,255,0.08)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            REQUEST DEMO
          </motion.button>
        </nav>
      </div>
    </motion.header>
  );
}
