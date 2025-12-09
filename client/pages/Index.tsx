import { useEffect, useState } from "react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import PortfolioSection from "@/components/PortfolioSection";
import ContactSection from "@/components/ContactSection";
import LoadingScreen from "@/components/LoadingScreen";

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      <LoadingScreen isLoading={isLoading} />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <a href="#" className="text-2xl font-bold glow-text">
            CN
          </a>

          <ul className="hidden md:flex gap-8">
            <li>
              <a
                href="#about"
                className="text-gray-300 hover:text-cyan-300 transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className="text-gray-300 hover:text-cyan-300 transition-colors"
              >
                Experience
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="text-gray-300 hover:text-cyan-300 transition-colors"
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                className="text-gray-300 hover:text-cyan-300 transition-colors"
              >
                Portfolio
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-gray-300 hover:text-cyan-300 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <a
              href="#contact"
              className="glass-sm px-4 py-2 rounded-lg text-cyan-300 font-semibold"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="relative">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <PortfolioSection />
        <ContactSection />
      </main>
    </div>
  );
}
