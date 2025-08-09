import React from "react";
import Image from "next/image";

import Vector from "../../../public/images/Vector.png";
import Icon from "../../../public/images/Icon.png";
import F1 from "../../../public/images/F1.png";
import F2 from "../../../public/images/F2.png";
import F3 from "../../../public/images/F3.png";
import F5 from "../../../public/images/F5.png";
import F4 from "../../../public/images/F4.png";

const Features = () => {
  return (
    <section className="bg-white text-black py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-16">
          <div className="flex flex-col mb-8 lg:mb-0">
            <span className=" font-semibold text-sm uppercase mb-2 px-2 py-1 rounded-full bg-[#11920030] border border-[#119200] max-w-fit">
              Benefit
            </span>
            <h1 className="font-sora text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Say goodbye to
              <br className="hidden md:block" /> Wallet Addresses.
            </h1>
          </div>
          <p className="text-gray-400 max-w-sm">
            Just enter the handle, select your token, and confirm. No
            copy-paste. No errors, no friction.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Token Support (Large) */}
          <div
            className="lg:col-span-1 md:row-span-2 bg-[#1A1A1A] rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between"
            style={{
              boxShadow: "-26px -39px 58px -17px #51FC8B",
            }}
          >
            <div className="flex justify-between items-start mb-4">
              <Image src={Icon} alt="plus" width={50} height={50} />
              <Image src={Vector} alt="plus" width={30} height={30} />
            </div>
            <h3 className="font-sora text-white text-4xl w-[200px]">
              Token Support
            </h3>
            <div className="relative w-full h-[400px] mt-8">
              <Image
                src={F1}
                alt="Mobile app screenshot showing token support"
                layout="fill"
                objectFit="contain"
              />
            </div>
          </div>

          {/* Card 2: Secure Transfers */}
          <div className="bg-[#1A1A1A] rounded-3xl p-6 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-sora text-white text-4xl">
                Secure Transfers
              </h3>
            </div>
            <div className="relative w-full h-[150px] md:h-[200px] ">
              <Image
                src={F2}
                alt="Secure transfers card design"
                width={400}
                height={400}
              />
            </div>
          </div>

          {/* Card 3: Romulus */}
          <div className="bg-[#1A1A1A] rounded-3xl p-6 relative overflow-hidden backdrop-filter backdrop-blur-lg bg-opacity-30">
            <div className="flex justify-between items-start mb-4">
              <div className="text-xl"></div>
              <Image src={Vector} alt="plus" width={30} height={30} />
            </div>
            <div className="relative w-full h-[150px] md:h-[200px] mt-4">
              <Image
                src={F3}
                alt="Romulus performance chart"
                layout="fill"
                objectFit="contain"
              />
            </div>
          </div>

          {/* Card 4: Current Balance */}
          <div className="bg-[#1A1A1A] rounded-3xl p-6 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div></div>
              <Image src={Vector} alt="plus" width={30} height={30} />
            </div>
            <div className="relative w-full h-[150px] md:h-[200px] mt-4">
              <div>
                <Image
                  src={F4}
                  alt="Current balance and fast swap"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
            </div>
          </div>

          {/* Card 5: Unique Identity */}
          <div className="bg-[#1A1A1A] rounded-3xl p-6 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-sora text-white text-4xl">Unique Identity</h3>
              <Image src={Vector} alt="plus" width={30} height={30} />
            </div>
            <div className="relative w-full h-[150px] md:h-[200px] mt-4">
              <Image
                src={F5}
                alt="Unique identity and exchange interface"
                layout="fill"
                objectFit="contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
