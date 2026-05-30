"use client";

import { motion } from "framer-motion";
import { FooterLinkColumn } from "@/components/FooterLinkColumn";

const SOLUTIONS = [
  "Core Banking CB7",
  "Digital Banking N7",
  "Open Banking",
  "Loan Origination\nSystem",
  "Loan Management\nSystem",
  "Digital\nTransformation"
];

const BANKING = [
  "About Us",
  "Solutions",
  "Contact",
  "Company",
  "Careers",
  "Insights",
  "Core Team",
  "Brand Center"
];

const SOCIALS = [
  "LinkedIn",
  "X"
];

export function Footer() {
  return (
    <footer className="section-dark pt-24 pb-16 relative overflow-hidden">
      <div className="w-full max-w-[1440px] px-[40px] mx-auto relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-16">

        {/* LEFT COLUMN: Massive N7 Text */}
        <div className="w-full lg:w-[35%] flex items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="text-[280px] lg:text-[360px] font-bold leading-[0.8] tracking-tighter"
              style={{
                background: "linear-gradient(180deg, #00B4FD 0%, #003ACE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              N7
            </span>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Grid Content */}
        <div className="w-full lg:w-[65%] flex flex-col gap-16 pt-4">

          {/* Row 1: Addresses */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
             {/* Column 1 */}
             <div className="flex flex-col gap-6">
                <h4 className="text-[16px] font-medium text-[#E9F4F9]">London</h4>
                <p className="text-[14px] text-[#E9F4F9]/60 leading-[160%]">
                   Linktia Infosystems Ltd – CB7,<br/>
                   26 Main Road Sundridge,TN14 6EP,<br/>
                   England, United Kingdom.
                </p>
             </div>
             {/* Column 2 */}
             <div className="flex flex-col gap-6">
                <h4 className="text-[16px] font-medium text-[#E9F4F9]">Dubai</h4>
                <p className="text-[14px] text-[#E9F4F9]/60 leading-[160%]">
                   Linktia Infosystems Ltd –<br/>
                   CB7,Jumeirah Business, Center 5<br/>
                   Cluster W, Jumeirah Lakes Towers,<br/>
                   Dubai, United Arab Emirates
                </p>
             </div>
             {/* Column 3 */}
             <div className="flex flex-col gap-6">
                <h4 className="text-[16px] font-medium text-[#E9F4F9]">London</h4>
                <p className="text-[14px] text-[#E9F4F9]/60 leading-[160%]">
                   Linktia Infosystems Ltd –<br/>
                   CB7,Nirmal, Anand Nagar,<br/>
                   Suncity Road, Pune,<br/>
                   Maharashtra, 411041, India
                </p>
             </div>
          </motion.div>

          {/* Row 2: Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
             <FooterLinkColumn title="Solutions" links={SOLUTIONS} preLineLinks />
             <FooterLinkColumn title="N7 Banking" links={BANKING} />
             <FooterLinkColumn title="Our Socials" links={SOCIALS} />
          </motion.div>

          {/* Row 3: Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 pt-8"
          >
            <p className="text-[12px] text-[#E9F4F9]/40 leading-[160%] max-w-[700px]">
              Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies<br className="hidden md:block" />
              Act 2006 in England and Wales | Number of Incorporation 13100992]
            </p>
          </motion.div>

        </div>
      </div>
    </footer>
  );
}
