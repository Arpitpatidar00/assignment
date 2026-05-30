"use client";

import { ArrowRight } from "lucide-react";

interface LearnMoreLinkProps {
  href?: string;
  className?: string;
}

export function LearnMoreLink({ href = "#", className = "" }: LearnMoreLinkProps) {
  return (
    <a
      href={href}
      className={`flex items-center gap-1.5 cursor-pointer text-[#00B4FD] hover:text-[#00B4FD] transition-colors uppercase text-[12px] font-bold group w-fit ${className}`}
      style={{ fontFamily: "var(--font-chivo-mono), 'Chivo Mono', monospace", letterSpacing: "1px" }}
    >
      <span className="relative pb-1">
        LEARN
        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-current"></span>
      </span>
      <span>MORE</span>
      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 ml-1" />
    </a>
  );
}
