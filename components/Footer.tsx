"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Heart, Code } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backToTopRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer content animation
      gsap.fromTo(
        contentRef.current?.children || [],
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Back to top button show/hide
      ScrollTrigger.create({
        start: "top -100",
        end: 99999,
        toggleClass: { className: "opacity-100 pointer-events-auto", targets: backToTopRef.current },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Back to Top Button */}
      <button
        ref={backToTopRef}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 opacity-0 pointer-events-none z-50"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <footer
        ref={footerRef}
        className="relative bg-gradient-to-b from-slate-900 to-black border-t border-white/10"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Code className="w-8 h-8 text-purple-400" />
                <h3 className="text-2xl font-bold text-white">Geeky Web Dev</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Crafting exceptional digital experiences with cutting-edge technology. 
                Your trusted partner for full-stack web development.
              </p>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Heart className="w-4 h-4 text-red-500" />
                <span>Built with passion by Abhishek & Akhil</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#services" className="text-gray-300 hover:text-purple-400 transition-colors duration-300">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#skills" className="text-gray-300 hover:text-purple-400 transition-colors duration-300">
                    Tech Skills
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-gray-300 hover:text-purple-400 transition-colors duration-300">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="text-gray-300 hover:text-purple-400 transition-colors duration-300">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-gray-300 hover:text-purple-400 transition-colors duration-300">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Services</h4>
              <ul className="space-y-2">
                <li className="text-gray-300">Full-Stack Development</li>
                <li className="text-gray-300">Frontend Development</li>
                <li className="text-gray-300">Backend Development</li>
                <li className="text-gray-300">Performance Optimization</li>
                <li className="text-gray-300">SEO Optimization</li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-300 text-sm">Email</p>
                  <p className="text-purple-400">hello@geekywebdev.com</p>
                </div>
                <div>
                  <p className="text-gray-300 text-sm">Phone</p>
                  <p className="text-purple-400">+1 (555) 123-4567</p>
                </div>
                <div>
                  <p className="text-gray-300 text-sm">Response Time</p>
                  <p className="text-purple-400">Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">
                © 2024 Geeky Web Dev. All rights reserved.
              </div>
              <div className="flex gap-6">
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}