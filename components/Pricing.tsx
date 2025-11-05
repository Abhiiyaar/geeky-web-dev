"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Star, Zap, Crown, Rocket, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for small projects and startups",
    price: "$999",
    duration: "per project",
    icon: Rocket,
    color: "from-blue-500 to-cyan-500",
    features: [
      "Custom Website Design",
      "Responsive Development",
      "Basic SEO Setup",
      "Contact Form Integration",
      "1 Month Support",
      "Performance Optimization",
      "Cross-browser Testing"
    ],
    notIncluded: [
      "Advanced Analytics",
      "Content Management System",
      "E-commerce Functionality",
      "API Integration"
    ],
    popular: false
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses and complex projects",
    price: "$2,499",
    duration: "per project",
    icon: Star,
    color: "from-purple-500 to-pink-500",
    features: [
      "Everything in Starter",
      "Advanced CMS Integration",
      "E-commerce Development",
      "API Integration",
      "Advanced Analytics Setup",
      "3 Months Support",
      "Database Design",
      "User Authentication",
      "Admin Dashboard"
    ],
    notIncluded: [
      "Custom API Development",
      "Mobile App Development",
      "Enterprise Solutions"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    description: "Complete solutions for large-scale applications",
    price: "$4,999",
    duration: "per project",
    icon: Crown,
    color: "from-orange-500 to-red-500",
    features: [
      "Everything in Professional",
      "Custom API Development",
      "Mobile App Development",
      "Enterprise Architecture",
      "6 Months Support & Maintenance",
      "Performance Monitoring",
      "Security Audit",
      "Cloud Deployment",
      "Team Training",
      "Priority Support"
    ],
    notIncluded: [],
    popular: false
  }
];

const additionalServices = [
  {
    title: "Hourly Development",
    price: "$75/hour",
    description: "Flexible development for specific tasks and consultations"
  },
  {
    title: "Maintenance Package",
    price: "$299/month",
    description: "Ongoing support, updates, and performance monitoring"
  },
  {
    title: "SEO Optimization",
    price: "$499",
    description: "One-time comprehensive SEO audit and implementation"
  }
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const plansRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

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

      // Pricing cards animation
      gsap.fromTo(
        ".pricing-card",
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
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: plansRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Additional services animation
      gsap.fromTo(
        ".service-item",
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>
      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-500/10 rounded-full mix-blend-multiply filter blur-xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Pricing Plans
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Transparent pricing with no hidden fees. Choose the perfect plan for your 
            project needs and budget.
          </p>
        </div>

        {/* Pricing Plans */}
        <div ref={plansRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card relative group ${
                plan.popular 
                  ? "scale-105 z-10" 
                  : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full">
                    <span className="text-white text-sm font-semibold flex items-center gap-1">
                      <Sparkles className="w-4 h-4" />
                      Most Popular
                    </span>
                  </div>
                </div>
              )}

              <div className={`relative h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl p-8 border transition-all duration-300 hover:shadow-2xl ${
                plan.popular 
                  ? "border-purple-500/50 hover:shadow-purple-500/20" 
                  : "border-white/10 hover:border-cyan-500/50 hover:shadow-cyan-500/20"
              }`}>
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  plan.popular 
                    ? "from-purple-500/10 to-pink-500/10" 
                    : "from-cyan-500/10 to-blue-500/10"
                }`}></div>
                
                <div className="relative z-10 h-full flex flex-col">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <plan.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-gray-300 text-sm">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-8">
                    <div className="text-4xl font-bold text-white mb-2">{plan.price}</div>
                    <div className="text-gray-400">{plan.duration}</div>
                  </div>

                  {/* Features */}
                  <div className="flex-1 mb-8">
                    <div className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                      {plan.notIncluded.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-3 opacity-50">
                          <div className="w-5 h-5 border-2 border-gray-600 rounded-full flex-shrink-0 mt-0.5"></div>
                          <span className="text-gray-500 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                    plan.popular
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/25"
                      : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                  }`}>
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div ref={servicesRef} className="mb-16">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Additional Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="service-item bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-white">{service.title}</h4>
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="text-2xl font-bold text-cyan-400 mb-2">{service.price}</div>
                <p className="text-gray-300 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <div className="inline-block">
            <p className="text-gray-300 mb-4">Need a custom solution?</p>
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Contact Us for Custom Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}