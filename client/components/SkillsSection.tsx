import { useEffect, useState } from "react";

interface SkillCategory {
  category: string;
  skills: string[];
  icon: string;
}

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("skills-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const skillCategories: SkillCategory[] = [
    {
      category: "Frontend",
      icon: "💻",
      skills: [
        "React",
        "Angular",
        "Redux",
        "JavaScript",
        "HTML5 & CSS",
        "Responsive Design",
      ],
    },
    {
      category: "Backend & Database",
      icon: "⚙️",
      skills: ["PHP", "Laravel", "Java", "MySQL", "Database Management"],
    },
    {
      category: "Design & UX",
      icon: "🎨",
      skills: [
        "Photoshop",
        "Illustrator",
        "InDesign",
        "After Effects",
        "CorelDraw",
        "UI/UX Principles",
      ],
    },
    {
      category: "E-Commerce",
      icon: "🛒",
      skills: ["Shopify", "WordPress", "WooCommerce", "Platform Integration"],
    },
    {
      category: "SEO & Marketing",
      icon: "📈",
      skills: ["On-Page SEO", "Off-Page SEO", "SMO", "ASO", "Content Strategy"],
    },
    {
      category: "Soft Skills",
      icon: "🤝",
      skills: [
        "Clear Communication",
        "Problem Solving",
        "Attention to Detail",
        "Team Leadership",
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div id="skills-section" className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="glow-text">Technical Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`glass p-6 md:p-8 transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-cyan-300">
                  {category.category}
                </h3>
              </div>

              {/* Skills list */}
              <ul className="space-y-3">
                {category.skills.map((skill, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-gray-300 hover:text-cyan-300 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional certifications section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8">
            Education & Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className={`glass p-6 md:p-8 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? "600ms" : "0ms",
              }}
            >
              <h4 className="text-cyan-300 font-bold text-lg mb-2">TERTIARY</h4>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-white">
                    System Development
                  </p>
                  <p className="text-gray-400 text-sm">
                    Varsity Institution of Science and Technology (2017-2018)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-white">
                    End User Computing
                  </p>
                  <p className="text-gray-400 text-sm">
                    National Certificate - Computer Architecture & ICT
                  </p>
                </div>
              </div>
            </div>

            <div
              className={`glass p-6 md:p-8 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? "700ms" : "0ms",
              }}
            >
              <h4 className="text-cyan-300 font-bold text-lg mb-2">
                SECONDARY
              </h4>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-white">High School</p>
                  <p className="text-gray-400 text-sm">
                    Sir John Adamson High School (2009-2013)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Continuous Learning
                  </p>
                  <p className="text-gray-400 text-sm">
                    Always updating skills in latest web technologies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
