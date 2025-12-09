import { useEffect, useState } from "react";

export default function AboutSection() {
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

    const element = document.getElementById("about-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const skills = [
    { name: "React", level: 95 },
    { name: "Frontend Development", level: 90 },
    { name: "SEO", level: 85 },
    { name: "Angular", level: 80 },
    { name: "PHP/Laravel", level: 75 },
    { name: "UI/UX Design", level: 85 },
  ];

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div id="about-section" className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="glow-text">About Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500" />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main about text */}
          <div
            className={`md:col-span-2 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="glass p-8 md:p-10">
              <h3 className="text-2xl font-bold text-orange-300 mb-4">
                Innovative Developer & SEO Specialist
              </h3>

              <p className="text-gray-300 mb-6 leading-relaxed">
                With over 5 years of experience in front-end development and
                digital marketing, I've mastered the art of creating responsive,
                user-friendly websites while optimizing them for search engines.
              </p>

              <p className="text-gray-300 mb-6 leading-relaxed">
                My expertise spans from modern JavaScript frameworks like React
                and Angular to comprehensive SEO strategies. I'm passionate about
                solving complex problems and delivering solutions that not only
                look amazing but also perform exceptionally well.
              </p>

              <p className="text-gray-300 leading-relaxed">
                Great communication skills and a strong commitment to research
                drive everything I do. Let's build something extraordinary
                together.
              </p>
            </div>
          </div>

          {/* Quick info */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="glass p-8 space-y-6">
              <div>
                <p className="text-orange-300 font-semibold mb-2">📍 Location</p>
                <p className="text-gray-300">22 Johanna Street, Haddon JHB</p>
              </div>

              <div>
                <p className="text-orange-300 font-semibold mb-2">📞 Phone</p>
                <p className="text-gray-300">063 451 5975</p>
              </div>

              <div>
                <p className="text-orange-300 font-semibold mb-2">📧 Email</p>
                <p className="text-gray-300 break-all">
                  Nicknyirenda@gmail.com
                </p>
              </div>

              <div>
                <p className="text-orange-300 font-semibold mb-2">🔗 Links</p>
                <a
                  href="https://linktr.ee/knicks_95"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-orange-300 transition-colors"
                >
                  My Links →
                </a>
              </div>

              <div>
                <p className="text-orange-300 font-semibold mb-2">📅 Birthday</p>
                <p className="text-gray-300">09 August 1995</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills section */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-white mb-8">Core Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`glass p-6 transition-all duration-1000 hover:shadow-lg hover:shadow-orange-500/50 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
                }}
              >
                <div className="flex justify-between items-center mb-3">
                  <p className="font-semibold text-white">{skill.name}</p>
                  <span className="text-orange-400 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-orange-500 to-amber-500 h-full transition-all duration-1000"
                    style={{
                      width: isVisible ? `${skill.level}%` : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
