"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Logo from "../../../public/images/Logo.png"; // Replace with your actual logo path

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    "What is KlipAi",
    "Send KlapAI",
    "AI Agent",
    "Testimonials",
    "Web3",
  ];

  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="w-full max-w-[1272px] h-[79px] bg-black border border-white/10 rounded-[15.73px] flex justify-between  md:justify-evenly  items-center px-4 backdrop-blur-sm">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src={Logo}
            alt="KlipAI Logo"
            width={120}
            height={40}
            className="object-contain"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="font-sora font-normal text-[16px] leading-[19.66px] text-[#F6E9E9] hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex">
          <button className="bg-primary text-black font-sora font-semibold text-[16px] rounded-[40px] px-6 py-2 hover:bg-primary/90 transition-colors">
            Login
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#F6E9E9]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-black border border-white/10 rounded-b-[15.73px] p-4 shadow-lg md:hidden">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-sora font-normal text-[16px] text-[#F6E9E9] hover:text-primary py-2"
                >
                  {item}
                </a>
              ))}
              <button className="bg-primary text-black font-sora font-semibold text-[16px] rounded-[40px] px-6 py-2 mt-2">
                Login
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
