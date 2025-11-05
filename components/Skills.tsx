"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    category: "Frontend",
    technologies: [
      { name: "Next.js", level: 95, color: "from-gray-800 to-white" },
      { name: "React.js", level: 95, color: "from-cyan-400 to-blue-500" },
      { name: "TypeScript", level: 90, color: "from-blue-500 to-blue-700" },
      { name: "Tailwind CSS", level: 95, color: "from-cyan-500 to-teal-500" },
    ],
  },
  {
    category: "Backend",
    technologies: [
      { name: "Node.js", level: 90, color: "from-green-500 to-green-700" },
      { name: "Express.js", level: 85, color: "from-gray-700 to-gray-900" },
      { name: "Python", level: 80, color: "from-blue-400 to-yellow-400" },
      { name: "REST APIs", level: 90, color: "from-purple-500 to-pink-500" },
    ],
  },
  {
    category: "Database",
    technologies: [
      { name: "MySQL", level: 85, color: "from-blue-600 to-blue-800" },
      { name: "MongoDB", level: 85, color: "from-green-600 to-green-800" },
      { name: "PostgreSQL", level: 80, color: "from-blue-700 to-indigo-800" },
      { name: "Redis", level: 75, color: "from-red-600 to-red-800" },
    ],
  },
  {
    category: "Tools & More",
    technologies: [
      { name: "Git/GitHub", level: 90, color: "from-orange-500 to-red-500" },
      { name: "Docker", level: 80, color: "from-blue-500 to-cyan-500" },
      { name: "AWS", level: 75, color: "from-orange-400 to-yellow-400" },
      { name: "Vercel", level: 85, color: "from-gray-900 to-black" },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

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

      // Category cards animation
      gsap.fromTo(
        ".skill-category",
        {
          y: 60,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: categoriesRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Skill bars animation
      gsap.fromTo(
        ".skill-bar",
        {
          width: "0%",
        },
        {
          width: "var(--skill-level)",
          duration: 1.5,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".skill-bar",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden"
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
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              Tech Skills
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Mastering modern technologies to deliver cutting-edge solutions that 
            drive business growth and innovation.
          </p>
        </div>

        {/* Skills Categories */}
        <div ref={categoriesRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skills.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="skill-category bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mr-3"></div>
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.technologies.map((tech, techIndex) => (
                  <div key={techIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">{tech.name}</span>
                      <span className="text-cyan-400 font-bold">{tech.level}%</span>
                    </div>
                    <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="skill-bar absolute top-0 left-0 h-full bg-gradient-to-r rounded-full transition-all duration-1000 ease-out"
                        style={{
                          '--skill-level': `${tech.level}%`,
                          background: `linear-gradient(to right, ${tech.color.split(' ').join(', ')})`,
                        } as React.CSSProperties}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Technologies */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap justify-center gap-3">
            {[
              "GraphQL", "NextAuth", "Prisma", "Framer Motion", 
              "Jest", "Cypress", "Storybook", "Webpack", 
              "Vite", "Firebase", "Supabase", "Stripe"
            ].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}