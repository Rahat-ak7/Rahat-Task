import Image from "next/image";
import React from "react";
import cryptoIcon1 from "../../../public/icons/cryptoIcon1.png";

const RightCryptoButton = () => {
  return (
    <button
      className="
      flex items-center justify-between
      bg-[#BC8C8C]/[0.34] 
      border border-[#C4C4C4] 
      rounded-[100px] 
      p-4 
       w-[190px] 
      h-[60px]
      backdrop-blur-sm
      hover:bg-[#BC8C8C]/[0.4]
      transition-all
    "
    >
      <div className="flex flex-col items-start">
        <span className="font-medium text-white">$2,951.73</span>
        <div className="flex gap-1 text-sm text-gray-900">
          <span>Apollo</span>
          <span>APL 17</span>
        </div>
      </div>

      {/* Icon moved to right side */}
      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
        <Image
          src={cryptoIcon1}
          alt="RLS"
          width={40}
          height={40}
          className="object-contain"
        />
      </div>
    </button>
  );
};

export default RightCryptoButton;
