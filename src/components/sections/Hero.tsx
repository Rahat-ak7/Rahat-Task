import Image from "next/image";
import { ArrowRight } from "lucide-react";
import phoneMockup from "../../../public/images/phoneMockup.png";
import graphic from "../../..//public/images/Graphic.png";
import LeftCryptoButton from "../ui/LeftButton";
import RightCryptoButton from "../ui/RightButton";

export default function Hero() {
  return (
    
    <section className="relative bg-white pt-[150px] pb-[200px] overflow-hidden">
          {/* Background only behind content */}
      {/* Hero Content */}
      <div className="container mx-auto px-4 flex flex-col items-center text-center relative z-10">
        <div className="absolute inset-0 max-w-[900px] mx-auto bg-[rgba(81,252,138,0.14)] rounded-[40px] blur-xl -z-10"></div>
    

        {/* Main Headline */}
        <h1 className="font-sora font-bold text-[48px] leading-[48px] max-w-[672px] mb-6">
          AI receipts. Simple crypto. Smart control.
        </h1>

        {/* Subheadline */}
        <p className="font-sora font-normal text-[16px] leading-[26px] text-black/80 max-w-[501px] mb-8 capitalize">
          Klip is your all-in-one decentralized wallet designed for security,
          flexibility, and full ownership.
        </p>

        {/* Primary CTA Button */}
        <button className="bg-primary text-black font-sora font-normal text-[14px] leading-[20px] uppercase rounded-[28px] px-8 py-4 flex items-center gap-2 hover:bg-primary/90 transition-colors mb-16">
          Get Started <ArrowRight size={18} />
        </button>

        {/* Background Graphic */}
        <div className="relative w-full max-w-[530px] h-[530px] mx-auto">
          {/* Main Graphic */}
          <Image
            src={graphic}
            alt="Decorative graphic"
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 530px"
          />

          {/* Phone Mockup */}
          <div className="absolute w-[1100px] h-[700px] md:w-[1000px] md:h-[600px] lg:w-[1100px] lg:h-[700px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src={phoneMockup}
              alt="Phone mockup"
              fill
              className="object-contain"
              sizes="(max-width: 640px) 300px, (max-width: 768px) 600px, 1100px"
            />
          </div>

          {/* Left Crypto Card */}
          <div
            className="absolute glass-effect w-[180px] h-[100px] sm:w-[200px] sm:h-[110px] md:w-[230px] md:h-[120px] rounded-[20px] p-3 md:p-4 
                    left-[5%] top-[25%] sm:left-[10%] sm:top-[28%] md:left-[15%] md:top-[30%] lg:left-[-22%] lg:top-[30%]"
          >
            <RightCryptoButton />
          </div>

          {/* Right Crypto Card */}
          <div
            className="absolute glass-effect w-[200px] h-[120px] sm:w-[230px] sm:h-[140px] md:w-[267px] md:h-[160px] rounded-[20px] p-3 md:p-4 
                    right-[5%] top-[55%] sm:right-[10%] sm:top-[58%] md:right-[15%] md:top-[60%] lg:right-[-28%] lg:top-[60%]"
          >
            <LeftCryptoButton />
          </div>
        </div>
      </div>
    </section>
  );
}
