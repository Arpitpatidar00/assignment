"use client";

import { Check } from "lucide-react";

interface FeatureChecklistProps {
  features: string[];
  checkColor?: string;
  textClassName?: string;
}

export function FeatureChecklist({
  features,
  checkColor = "#0070F3",
  textClassName = "text-[#E9F4F9]/70 text-[14px] leading-tight pr-4",
}: FeatureChecklistProps) {
  return (
    <div className="flex flex-col gap-5">
      {features.map((feature, idx) => (
        <div key={idx} className="flex items-start gap-3">
          <div
            className="mt-0.5 w-[18px] h-[18px] rounded-full flex-shrink-0 flex items-center justify-center"
            style={{ backgroundColor: checkColor }}
          >
            <Check size={12} className="text-white" strokeWidth={3} />
          </div>
          <span
            className={textClassName}
            style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
          >
            {feature}
          </span>
        </div>
      ))}
    </div>
  );
}
