"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-3xl">
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 py-4 shadow-xl">
        <div className="flex items-center justify-between">
          <Link href="#home" className="text-white font-bold text-xl">
            Geeky Web Dev
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link
              href="#services"
              className="text-white/90 hover:text-white transition-colors"
            >
              Services
            </Link>
            <Link
              href="#skills"
              className="text-white/90 hover:text-white transition-colors"
            >
              Skills
            </Link>
            <Link
              href="#about"
              className="text-white/90 hover:text-white transition-colors"
            >
              About
            </Link>
            <Link
              href="#portfolio"
              className="text-white/90 hover:text-white transition-colors"
            >
              Portfolio
            </Link>
            <Link
              href="#pricing"
              className="text-white/90 hover:text-white transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="#contact"
              className="text-white/90 hover:text-white transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/20">
            <div className="flex flex-col space-y-3">
              <Link
                href="#services"
                className="text-white/90 hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link
                href="#skills"
                className="text-white/90 hover:text-white transition-colors"
              >
                Skills
              </Link>
              <Link
                href="#about"
                className="text-white/90 hover:text-white transition-colors"
              >
                About
              </Link>
              <Link
                href="#portfolio"
                className="text-white/90 hover:text-white transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="#pricing"
                className="text-white/90 hover:text-white transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="#contact"
                className="text-white/90 hover:text-white transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
