"use client";

import React from "react";
import Image from "next/image";
import { useScroll, motion, useTransform } from "framer-motion";

// Import images properly
import Logo01 from "../../../public/images/Logo01.png";
import Logo02 from "../../../public/images/Logo02.png";
import Logo03 from "../../../public/images/Logo03.png";
import Logo04 from "../../../public/images/Logo04.png";
import Logo05 from "../../../public/images/Logo05.png";

// Logos array with correct references
const logos = [
  { src: Logo01, alt: "Logoipsum 211" },
  { src: Logo02, alt: "Logoipsum 221" },
  { src: Logo03, alt: "Logoipsum 225" },
  { src: Logo04, alt: "Logo IPS 2" },
  { src: Logo05, alt: "Logoipsum 226" },
];

const Partners = () => {
  const scrollRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });

  // Controls the horizontal scroll animation
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto">
        <h2
          className="
            font-sora font-medium text-[24px] leading-[120%] tracking-[-4%] text-center
            text-[#C4C4C4] mb-12
          "
        >
          Partnered with worldwide leading companies
        </h2>

        <div className="relative overflow-hidden">
          <motion.div
            ref={scrollRef}
            style={{ x }}
            className="flex gap-16 md:gap-24 lg:gap-32 w-max"
          >
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="flex-shrink-0">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={140}
                  height={40}
                  className="opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </div>
            ))}
          </motion.div>

          {/* Gradient overlays for smooth fading at edges */}
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Partners;
