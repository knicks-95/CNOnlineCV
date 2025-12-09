import { useEffect, useState } from "react";

interface Experience {
  company: string;
  title: string;
  period: string;
  description: string[];
}

export default function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("experience-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const experiences: Experience[] = [
    {
      company: "TSOGO SUN",
      title: "Digital Specialist",
      period: "Dec 2022 - Present",
      description: [
        "Execute briefs for websites, apps, YouTube and Google My Business",
        "Maintain and update online content per SEO best practices",
        "Conduct Quality Assurance checks across all digital platforms",
        "Implement SEO, ASO & SMO strategies with creative design",
      ],
    },
    {
      company: "BEST WEB DESIGN",
      title: "Website Manager / Front-end Developer",
      period: "Feb 2020 - 2022",
      description: [
        "Planned, implemented, and managed e-commerce platforms",
        "Provided troubleshooting and security maintenance",
        "Coded in HTML, CSS, JavaScript, and PHP",
        "Managed database and web traffic metrics",
      ],
    },
    {
      company: "SIBOZWORLD BUSINESS GROUP",
      title: "Website Manager / Front End Developer",
      period: "July 2019 - Jan 2020",
      description: [
        "Worked closely with Sales and Leadership teams",
        "Created and promoted digital content strategies",
        "Refreshed existing content for improved performance",
        "Analyzed metrics and obsessed over results",
      ],
    },
    {
      company: "KNOX TECHNOLOGY",
      title: "Junior Front-End Developer",
      period: "Oct 2018 - Jun 2019",
      description: [
        "Created features and functionality on e-commerce sites",
        "Recommended bug fixes and conducted code reviews",
        "Designed and implemented HTML sites and email templates",
        "Ensured 508 Compliance during development",
      ],
    },
  ];

  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div id="experience-section" className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="glow-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
        </div>

        {/* Experience cards */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`glass p-6 md:p-8 cursor-pointer transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/50 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              } ${activeIndex === index ? "border-cyan-500" : "border-white/20"}`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
              onClick={() => setActiveIndex(index)}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                  <p className="text-cyan-400 font-semibold mt-1">{exp.title}</p>
                </div>
                <div className="glass-sm px-4 py-2 w-fit">
                  <p className="text-cyan-300 font-semibold text-sm">
                    {exp.period}
                  </p>
                </div>
              </div>

              <div
                className={`transition-all duration-500 overflow-hidden ${
                  activeIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-2 pt-4 border-t border-white/10">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="text-gray-300 flex gap-3">
                      <span className="text-cyan-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline visualization */}
        <div className="mt-16 relative">
          <h3 className="text-2xl font-bold text-white mb-8">Journey Timeline</h3>
          <div className="relative pl-8 md:pl-0">
            {experiences.map((_, index) => (
              <div
                key={index}
                className={`mb-8 md:flex items-center gap-4 transition-all duration-500 ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 150}ms` : "0ms",
                }}
              >
                {/* Timeline dot */}
                <div className="absolute -left-5 md:static w-3 h-3 bg-cyan-500 rounded-full mt-2 md:mt-0 animate-pulse-glow" />

                {/* Timeline label */}
                <div className="glass-sm px-4 py-2">
                  <p className="text-cyan-300 font-semibold">
                    {experiences[index].period}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
