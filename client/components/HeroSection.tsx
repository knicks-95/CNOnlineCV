import { useEffect, useState } from "react";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-20">
      {/* Animated background orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full mix-blend-screen filter blur-3xl animate-float opacity-30" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-amber-500/20 rounded-full mix-blend-screen filter blur-3xl animate-float opacity-20" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight">
                <span className="glow-text block mb-2">CHIMANGO</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-orange-200">
                  NICK
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-orange-300 font-semibold">
                SEO Specialist / Front End Developer
              </p>

              <p className="text-gray-300 text-base md:text-lg max-w-md leading-relaxed">
                5+ years crafting responsive websites and mastering the art of
                On and Off-page SEO. React, Redux, Angular specialist with a
                passion for innovative design.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="#about"
                  className="glass px-8 py-3 rounded-lg font-semibold text-orange-300 hover:text-orange-100 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50 border-orange-500/50 hover:border-orange-400"
                >
                  Explore More ↓
                </a>
                <a
                  href="tel:0634515975"
                  className="glass px-8 py-3 rounded-lg font-semibold text-white hover:text-orange-300 transition-all duration-300"
                >
                  Call Me
                </a>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="glass-sm p-3 text-center">
                  <p className="text-2xl font-bold glow-sm">5+</p>
                  <p className="text-xs text-gray-400">Years Exp</p>
                </div>
                <div className="glass-sm p-3 text-center">
                  <p className="text-2xl font-bold glow-sm">50+</p>
                  <p className="text-xs text-gray-400">Projects</p>
                </div>
                <div className="glass-sm p-3 text-center">
                  <p className="text-2xl font-bold glow-sm">100%</p>
                  <p className="text-xs text-gray-400">Dedicated</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Profile image */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            <div className="relative">
              {/* Glowing border effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl blur-xl opacity-30 animate-pulse-glow" />

              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden glass p-1">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F9fa53359f2814191829516c56789fa75%2F057fe44badfb44ab9c755999c8ae457b?format=webp&width=600"
                  alt="Chimango Nick Nyirenda"
                  className="rounded-xl object-cover hero-image"
                />

                {/* Overlay accent */}
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/0 via-transparent to-amber-500/10 rounded-xl pointer-events-none" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 glass px-6 py-3 rounded-full font-bold">
                <span className="glow-sm">Based in JHB</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-orange-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
