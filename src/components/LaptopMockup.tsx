"use client";

import Image from "next/image";

interface LaptopMockupProps {
  imageSrc: string;
  imageAlt: string;
}

export function LaptopMockup({ imageSrc, imageAlt }: LaptopMockupProps) {
  return (
    <>
      <div
        className="relative w-full aspect-[16/10] rounded-t-[16px] rounded-b-[4px] shadow-2xl p-2"
        style={{
          background: "linear-gradient(#0a1525, #0a1525) padding-box, linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%) border-box",
          border: "1.05px solid transparent"
        }}
      >
        {/* Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[60px] h-[12px] bg-[#0a1525] rounded-b-[6px] z-20 flex justify-center items-center border-b border-x border-[#00B4FD]/20">
          <div className="w-[4px] h-[4px] rounded-full bg-white/20"></div>
        </div>

        {/* Screen */}
        <div className="relative w-full h-full overflow-hidden rounded-t-[8px] rounded-b-[2px]">
          <Image src={imageSrc} alt={imageAlt} fill className="object-cover object-left-top" />
        </div>
      </div>
      {/* Laptop Base */}
      <div
        className="w-[110%] h-[18px] -ml-[5%] rounded-b-xl rounded-t-sm shadow-[0_10px_30px_rgba(0,180,253,0.15)] relative z-10"
        style={{
          background: "linear-gradient(#0a1525, #0a1525) padding-box, linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%) border-box",
          border: "1.05px solid transparent"
        }}
      ></div>
    </>
  );
}
