"use client";

import { ArrowRight } from "lucide-react";

interface FooterLinkColumnProps {
  title: string;
  links: string[];
  /** Whether links use whitespace-pre-line for multi-line labels */
  preLineLinks?: boolean;
}

export function FooterLinkColumn({ title, links, preLineLinks = false }: FooterLinkColumnProps) {
  return (
    <div className="flex flex-col gap-8">
      <h4 className="text-[16px] font-medium text-[#E9F4F9]">{title}</h4>
      <div className="flex flex-col gap-4">
        {links.map((link) => (
          <a key={link} href="#" className="flex items-start justify-between group w-full lg:w-[85%]">
            <span
              className={`text-[14px] text-[#E9F4F9]/70 group-hover:text-[#E9F4F9] transition-colors leading-[140%] ${preLineLinks ? "whitespace-pre-line" : ""}`}
            >
              {link}
            </span>
            <ArrowRight size={14} className="text-[#00B4FD] group-hover:translate-x-1 transition-transform mt-1" />
          </a>
        ))}
      </div>
    </div>
  );
}
