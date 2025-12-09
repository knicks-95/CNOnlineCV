import { useEffect, useState } from "react";

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("contact-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to a backend
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div id="contact-section" className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="glow-text">Get In Touch</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Have a project in mind? Let's collaborate and create something
            amazing together!
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6" />
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <a
            href="tel:0634515975"
            className={`glass p-6 md:p-8 text-center transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/50 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{
              transitionDelay: isVisible ? "0ms" : "0ms",
            }}
          >
            <div className="text-4xl mb-4">📞</div>
            <h3 className="font-bold text-white mb-2">Call Me</h3>
            <p className="text-cyan-300 font-semibold">063 451 5975</p>
          </a>

          <a
            href="mailto:Nicknyirenda@gmail.com"
            className={`glass p-6 md:p-8 text-center transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/50 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{
              transitionDelay: isVisible ? "100ms" : "0ms",
            }}
          >
            <div className="text-4xl mb-4">📧</div>
            <h3 className="font-bold text-white mb-2">Email</h3>
            <p className="text-cyan-300 font-semibold text-sm break-all">
              Nicknyirenda@gmail.com
            </p>
          </a>

          <a
            href="https://linktr.ee/knicks_95"
            target="_blank"
            rel="noopener noreferrer"
            className={`glass p-6 md:p-8 text-center transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/50 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{
              transitionDelay: isVisible ? "200ms" : "0ms",
            }}
          >
            <div className="text-4xl mb-4">🔗</div>
            <h3 className="font-bold text-white mb-2">Social Links</h3>
            <p className="text-cyan-300 font-semibold">All My Links</p>
          </a>
        </div>

        {/* Contact form */}
        <div
          className={`glass p-8 md:p-12 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{
            transitionDelay: isVisible ? "300ms" : "0ms",
          }}
        >
          <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

          {submitted ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">✨</div>
              <p className="text-cyan-300 font-semibold text-lg">
                Thanks for reaching out!
              </p>
              <p className="text-gray-400 mt-2">
                I'll get back to you as soon as possible.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-cyan-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full glass-sm px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-cyan-300 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full glass-sm px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-cyan-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full glass-sm px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full glass px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 mb-2">
            © 2024 Chimango Nick Nyirenda. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Crafted with 💙 for innovative digital experiences
          </p>
        </div>
      </div>
    </section>
  );
}
