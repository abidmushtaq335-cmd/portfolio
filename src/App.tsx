export default function PortfolioWebsite() {
  const skills = [
    "FTTx / FTTH Operations",
    "SLA & MTTR Management",
    "OLT Operations",
    "Aerial Fiber Maintenance",
    "Telecom Infrastructure",
    "Team Supervision",
    "Troubleshooting & Fault Resolution",
    "Project Coordination",
  ];

  const experience = [
    {
      role: "FTTx Supervisor",
      company: "Reliance Jio",
      points: [
        "Managing and maintaining SLA and MTTR for fiber network operations.",
        "Supervising aerial fiber maintenance and connectivity from OLT.",
        "Coordinating with field teams for smooth installation and fault resolution.",
        "Monitoring telecom infrastructure performance and ensuring uptime.",
        "Troubleshooting fiber connectivity and network-related issues.",
      ],
    },
  ];

  const projects = [
    {
      title: "Jio Fiber Launch Project – Leh",
      description:
        "Contributed to the successful launching and deployment of Jio Fiber services in Leh, including aerial fiber setup, OLT connectivity, and network deployment in challenging conditions.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-black to-blue-950" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Aabid Mushtaq Bhat
          </h1>

          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-gray-300">
            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>
            <a href="#experience" className="hover:text-cyan-400 transition">
              Experience
            </a>
            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-cyan-400 transition">
              Skills
            </a>
            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
            Telecom Infrastructure Specialist
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            Building Reliable
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Fiber Networks
            </span>
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mb-10">
            Dedicated FTTx Supervisor at Reliance Jio with expertise in telecom infrastructure,
            OLT operations, aerial fiber maintenance, SLA & MTTR management, and team coordination.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all duration-300 shadow-lg shadow-cyan-500/30"
            >
              Contact Me
            </a>

            <a
              href="#projects"
              className="px-8 py-4 rounded-2xl border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
            >
              View Projects
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full" />

          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2rem] p-10 shadow-2xl">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <h3 className="text-4xl font-bold text-cyan-400">3+</h3>
                <p className="text-gray-400 mt-2">Major Telecom Domains</p>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <h3 className="text-4xl font-bold text-cyan-400">24/7</h3>
                <p className="text-gray-400 mt-2">Network Monitoring</p>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 col-span-2">
                <h3 className="text-2xl font-bold mb-3">Core Expertise</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                    FTTH Operations
                  </span>
                  <span className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                    OLT Connectivity
                  </span>
                  <span className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                    Fiber Maintenance
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
              About Me
            </p>

            <h3 className="text-4xl font-bold mb-8">
              Passionate About Modern Telecom Infrastructure
            </h3>

            <p className="text-gray-300 leading-relaxed text-lg mb-6">
              I specialize in managing and maintaining high-performance fiber network operations,
              ensuring smooth connectivity and minimizing downtime through efficient SLA and MTTR handling.
            </p>

            <p className="text-gray-400 leading-relaxed">
              From aerial fiber deployment to OLT connectivity and troubleshooting, I bring hands-on
              expertise in supervising telecom infrastructure projects and coordinating teams to deliver
              reliable network performance.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400/40 transition-all duration-300">
              <h4 className="text-2xl font-semibold mb-3 text-cyan-400">
                Education
              </h4>
              <p className="text-lg text-white">Bachelor of Technology (B.Tech)</p>
              <p className="text-gray-400 mt-2">SRM University</p>
            </div>

            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400/40 transition-all duration-300">
              <h4 className="text-2xl font-semibold mb-3 text-cyan-400">
                Current Role
              </h4>
              <p className="text-lg text-white">FTTx Supervisor</p>
              <p className="text-gray-400 mt-2">Reliance Jio</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-16 text-center">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
            Experience
          </p>
          <h3 className="text-5xl font-bold">Professional Journey</h3>
        </div>

        <div className="space-y-8">
          {experience.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2rem] p-10 hover:border-cyan-400/40 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div>
                  <h4 className="text-3xl font-bold">{item.role}</h4>
                  <p className="text-cyan-400 text-lg mt-2">{item.company}</p>
                </div>

                <div className="px-5 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm w-fit">
                  Telecom Operations
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {item.points.map((point, i) => (
                  <div
                    key={i}
                    className="bg-black/30 rounded-2xl p-5 border border-white/5 hover:border-cyan-400/30 transition"
                  >
                    <p className="text-gray-300 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-16 text-center">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
            Featured Project
          </p>
          <h3 className="text-5xl font-bold">Deployment Experience</h3>
        </div>

        <div className="grid lg:grid-cols-1 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative overflow-hidden backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2rem] p-10 hover:border-cyan-400/40 transition-all duration-500 group"
            >
              <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full group-hover:scale-125 transition-all duration-700" />

              <div className="relative z-10">
                <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm mb-6">
                  Telecom Deployment
                </div>

                <h4 className="text-4xl font-bold mb-6">{project.title}</h4>

                <p className="text-gray-300 text-lg leading-relaxed max-w-4xl">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-16 text-center">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
            Skills
          </p>
          <h3 className="text-5xl font-bold">Technical Expertise</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-6 h-6 rounded-full bg-cyan-400" />
              </div>

              <h4 className="text-lg font-semibold leading-relaxed text-gray-200">
                {skill}
              </h4>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-24">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2.5rem] p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10" />

          <div className="relative z-10">
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
              Contact
            </p>

            <h3 className="text-5xl font-bold mb-8">
              Let’s Build Better Connectivity
            </h3>

            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              Open to telecom infrastructure opportunities, fiber network projects, and operations management roles.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-lg">
              <a
                href="tel:7780827962"
                className="px-8 py-4 rounded-2xl bg-black/40 border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                📞 7780827962
              </a>

              <a
                href="mailto:Abidmushtaq335@gmail.com"
                className="px-8 py-4 rounded-2xl bg-black/40 border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                ✉️ Abidmushtaq335@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
        © 2026 Aabid Mushtaq Bhat • Telecom Infrastructure Portfolio
      </footer>
    </div>
  );
}
