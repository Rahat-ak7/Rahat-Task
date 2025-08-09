import Image from "next/image";
import React from "react";
import cryptoIcon2 from "../../../public/icons/cryptoIcon2.png";

const LeftCryptoButton = () => {
  return (
    <button
      className="
      flex items-center 
      bg-[#BC8C8C]/[0.34] 
      border border-[#C4C4C4] 
      rounded-[100px] 
      p-4 
      gap-6
      w-[190px] 
      h-[60px] 
      backdrop-blur-sm
      hover:bg-[#BC8C8C]/[0.4]
      transition-all
    "
    >
      {/* Replace with your actual crypto icon component */}
      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
        <Image
          src={cryptoIcon2}
          alt="APL"
          width={40}
          height={40}
          className="object-contain"
        />
      </div>

      <div className="flex flex-col items-start">
        <span className="font-medium text-white">$2,951.73</span>
        <div className="flex gap-1 text-sm text-gray-900">
          <span>Apollo</span>
          <span>APL 17</span>
        </div>
      </div>
    </button>
  );
};

export default LeftCryptoButton;
