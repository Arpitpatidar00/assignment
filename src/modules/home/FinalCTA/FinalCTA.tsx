"use client";

import { motion } from "framer-motion";

export function FinalCTA() {
  return (
    <section className="section-dark py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10"
        >
          <div className="flex flex-col gap-4 max-w-[540px]">
            <h2 className="heading-section">
              Take the full advantage of going paper-less now.
            </h2>
            <p className="body-text text-[#E9F4F9]/70 max-w-[480px]">
              CB7 helps your financial institution improve the client experience,
              automate and optimize procedures, simplify banking operations
            </p>
          </div>
          <div className="flex items-center gap-5">
            <button className="btn-outline">Contact Us</button>
            <button className="btn-sky">REQUEST DEMO</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
