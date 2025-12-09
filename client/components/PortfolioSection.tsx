import { useEffect, useState } from "react";

interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  icon: string;
}

export default function PortfolioSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("portfolio-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const projects: Project[] = [
    {
      title: "E-commerce Platform",
      category: "Web Development",
      description:
        "Full-stack e-commerce solution with secure payment integration and inventory management",
      tags: ["React", "PHP", "MySQL", "Shopify"],
      icon: "🛒",
    },
    {
      title: "SEO Optimization",
      category: "SEO",
      description:
        "Implemented comprehensive SEO strategy resulting in 300% increase in organic traffic",
      tags: ["SEO", "Analytics", "Content Strategy"],
      icon: "📈",
    },
    {
      title: "Responsive Web Design",
      category: "Web Design",
      description:
        "Created mobile-first responsive design with pixel-perfect implementation across all devices",
      tags: ["HTML5", "CSS", "Responsive", "UI/UX"],
      icon: "📱",
    },
    {
      title: "WordPress Integration",
      category: "Web Development",
      description:
        "Built custom WordPress plugins and themes for content management and marketing automation",
      tags: ["WordPress", "PHP", "JavaScript", "WooCommerce"],
      icon: "📝",
    },
    {
      title: "Angular Dashboard",
      category: "Web Development",
      description:
        "Developed interactive admin dashboard with real-time data visualization and user management",
      tags: ["Angular", "TypeScript", "Charts", "API Integration"],
      icon: "📊",
    },
    {
      title: "Social Media Strategy",
      category: "Marketing",
      description:
        "Created and executed multi-platform social media campaigns with 250% engagement growth",
      tags: ["SMO", "Content Creation", "Analytics", "Strategy"],
      icon: "📱",
    },
  ];

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div id="portfolio-section" className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="glow-text">Portfolio</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "glass border-cyan-500 text-cyan-300 shadow-lg shadow-cyan-500/50"
                  : "glass-sm text-gray-300 hover:text-cyan-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className={`glass p-6 md:p-8 transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500 cursor-pointer group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              {/* Icon */}
              <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                {project.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>

              {/* Category */}
              <p className="text-cyan-400 text-sm font-semibold mb-3">
                {project.category}
              </p>

              {/* Description */}
              <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="glass-sm px-3 py-1 text-xs text-cyan-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center">
          <p className="text-gray-300 mb-6 text-lg">
            Want to see more of my work or collaborate?
          </p>
          <a
            href="#contact"
            className="glass px-8 py-4 rounded-lg font-semibold text-cyan-300 hover:text-cyan-100 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50 border-cyan-500/50 hover:border-cyan-400 inline-block"
          >
            Let's Talk About Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
