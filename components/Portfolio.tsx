"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github, Smartphone, Globe, ShoppingCart, Database } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const portfolioItems = [
  {
    title: "E-Commerce Platform",
    description: "Modern e-commerce solution with real-time inventory, payment integration, and admin dashboard.",
    image: "/api/placeholder/600/400",
    category: "Full-Stack",
    technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    icon: ShoppingCart,
    features: ["Real-time Inventory", "Payment Gateway", "Admin Dashboard", "Responsive Design"],
    link: "#",
    github: "#"
  },
  {
    title: "SaaS Dashboard",
    description: "Analytics dashboard with data visualization, user management, and subscription billing.",
    image: "/api/placeholder/600/400",
    category: "Web Application",
    technologies: ["React", "TypeScript", "PostgreSQL", "Chart.js"],
    icon: Database,
    features: ["Data Analytics", "User Management", "Subscription Billing", "Real-time Updates"],
    link: "#",
    github: "#"
  },
  {
    title: "Mobile Banking App",
    description: "Secure mobile banking application with biometric authentication and transaction management.",
    image: "/api/placeholder/600/400",
    category: "Mobile App",
    technologies: ["React Native", "Node.js", "MySQL", "JWT"],
    icon: Smartphone,
    features: ["Biometric Auth", "Transaction History", "Push Notifications", "Security"],
    link: "#",
    github: "#"
  },
  {
    title: "Real Estate Platform",
    description: "Property listing platform with advanced search, virtual tours, and agent management.",
    image: "/api/placeholder/600/400",
    category: "Web Platform",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Mapbox"],
    icon: Globe,
    features: ["Property Search", "Virtual Tours", "Agent Profiles", "Lead Management"],
    link: "#",
    github: "#"
  },
  {
    title: "Social Media Analytics",
    description: "Comprehensive analytics tool for social media performance tracking and reporting.",
    image: "/api/placeholder/600/400",
    category: "Analytics Tool",
    technologies: ["Vue.js", "Python", "Redis", "GraphQL"],
    icon: Database,
    features: ["Multi-platform Integration", "Custom Reports", "Real-time Data", "API Access"],
    link: "#",
    github: "#"
  },
  {
    title: "Learning Management System",
    description: "Educational platform with video streaming, quizzes, and progress tracking.",
    image: "/api/placeholder/600/400",
    category: "EdTech",
    technologies: ["Next.js", "AWS", "MySQL", "WebRTC"],
    icon: Globe,
    features: ["Video Streaming", "Interactive Quizzes", "Progress Tracking", "Certification"],
    link: "#",
    github: "#"
  }
];

const categories = ["All", "Full-Stack", "Web Application", "Mobile App", "Web Platform", "Analytics Tool", "EdTech"];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo(
        titleRef.current,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Filter buttons animation
      gsap.fromTo(
        ".filter-btn",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: filterRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Portfolio items animation
      gsap.fromTo(
        ".portfolio-item",
        {
          y: 80,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: portfolioRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-purple-900/20 to-slate-800 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Our Work
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of cutting-edge projects that showcase our expertise 
            in creating exceptional digital experiences.
          </p>
        </div>

        {/* Category Filter */}
        <div ref={filterRef} className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`filter-btn px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                index === 0
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                  : "bg-white/10 text-gray-300 hover:bg-white/20 border border-white/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div ref={portfolioRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="portfolio-item group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              {/* Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <item.icon className="w-16 h-16 text-white/50" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/30 rounded-full">
                  <span className="text-cyan-300 text-sm font-medium">{item.category}</span>
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                    <ExternalLink className="w-4 h-4 text-white" />
                  </button>
                  <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                    <Github className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                  {item.title}
                </h3>
                
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {item.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded text-xs text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Key Features */}
                <div className="space-y-1">
                  {item.features.slice(0, 2).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-xs text-gray-400">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
            <span className="text-white font-semibold">View All Projects</span>
            <ExternalLink className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </section>
  );
}