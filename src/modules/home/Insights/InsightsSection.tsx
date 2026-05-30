"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { BLOG_POSTS } from "@/constants";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function InsightsSection() {
  const featured = useMemo(() => BLOG_POSTS.find((p) => p.featured), []);
  const others = useMemo(() => BLOG_POSTS.filter((p) => !p.featured), []);

  return (
    <section className="section-dark py-24 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="glow-ellipse w-[500px] h-[500px] opacity-[0.1] right-[-200px] top-1/3 absolute pointer-events-none" />

      <div className="w-full max-w-[1440px] px-[40px] mx-auto relative z-10 flex flex-col lg:flex-row gap-6 lg:gap-8">

        {/* LEFT COLUMN: Title and Button */}
        <div className="w-full lg:w-1/2 relative">
          {/* Centered gradient glow for the left section */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.15] pointer-events-none z-0"
            style={{ background: "linear-gradient(103.43deg, #00B4FD -1.02%, #003ACE 83.53%)" }}
          />

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-10 lg:sticky relative z-10"
          >
            <h2 className="heading-section max-w-[600px] m-0 leading-tight">
              Get yourself up-to-speed on all the things happening in fintech
            </h2>
            <button className="btn-outline btn-outline--sm w-fit">INSIGHTS</button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Blog Grid */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* FEATURED POST (Horizontal, full width) */}
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="col-span-1 md:col-span-2 rounded-[18px] p-6 flex flex-col bg-[#01141B] md:flex-row gap-8 relative overflow-hidden group cursor-pointer"
              >
                {/* Image Side */}
                <div className="w-full md:w-1/2 rounded-[12px] overflow-hidden bg-[#0A1633] flex items-center justify-center min-h-[240px] relative">
                  <Image
                    src="/images/InsightsSection/Frame 55.png"
                    alt="Featured Image"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Content Side */}
                <div className="w-full md:w-1/2 flex flex-col justify-between py-2">
                  <div className="flex flex-col gap-4">
                    <span
                      className="text-[12px] text-[#64A8C4] uppercase tracking-wider"
                      style={{ fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace" }}
                    >
                      {featured.category}
                    </span>
                    <h3 className="text-[24px] font-medium text-[#E9F4F9] leading-[130%]">
                      {featured.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-[12px] text-[#64A8C4]">{featured.author}</span>
                      <span className="text-[12px] text-[#64A8C4]">{featured.date}</span>
                    </div>
                  </div>

                  <button
                    className="mt-8 btn-outline--dark btn-outline--sm w-full text-[11px] uppercase tracking-wider"
                    style={{
                      fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
                      color: "#E9F4F980",
                      padding: "8px 32px",
                      borderRadius: "10px",
                      border: "1px solid #E9F4F980",
                    }}
                  >
                    READ MORE
                  </button>
                </div>
              </motion.div>
            )}

            {/* OTHER POSTS (Vertical, half width) */}
            {others.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="col-span-1 rounded-[18px] p-6 flex flex-col bg-[#01141B] justify-between min-h-[280px] cursor-pointer group relative"
              >
                <div className="flex flex-col gap-4">
                  <span
                    className="text-[12px] text-[#2490BB] uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace" }}
                  >
                    {post.category}
                  </span>
                  <h3 className="text-[22px] font-medium text-[#E9F4F9] leading-[130%]">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-[12px] text-[#64A8C4]">{post.author}</span>
                    <span className="text-[12px] text-[#64A8C4]">{post.date}</span>
                  </div>
                </div>

                <button
                  className="mt-10 btn-outline--dark btn-outline--sm w-full text-[11px] uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace",
                    color: "#E9F4F980",
                    padding: "8px 32px",
                    borderRadius: "10px",
                    border: "1px solid #E9F4F980",
                  }}
                >
                  READ MORE
                </button>
              </motion.div>
            ))}
          </div>

          {/* READ ALL Link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex justify-end mt-4"
          >
            <a
              href="#"
              className="flex items-center gap-2 text-[#00B4FD] text-[12px] uppercase font-bold tracking-widest hover:text-[#00B4FD]/80 transition-colors group"
              style={{ fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace" }}
            >
              <span><span className="underline underline-offset-4 decoration-1">READ</span> ALL INSIGHTS</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
