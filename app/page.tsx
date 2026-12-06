// src/app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, Code, Database, Server, BarChart3, Users, Globe } from "lucide-react";
import { motion } from "framer-motion";

// ─── AnimatedCounter ───────────────────────────────────────
function AnimatedCounter({ end, suffix = "", prefix = "", duration = 2000 }: {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let start: number | null = null;
    const animate = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [visible, end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

// ─── ScrollIndicator ───────────────────────────────────────
function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
      <span className="text-gray-600 text-xs tracking-widest uppercase">Scroll</span>
      <div className="relative w-[1px] h-14 overflow-hidden">
        <div
          className="absolute w-full h-[60%] bg-gradient-to-b from-blue-400 to-transparent"
          style={{ animation: "scrollLine 2.5s ease-in-out infinite" }}
        />
      </div>
    </div>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skills = [
    { name: "JavaScript", level: 95, color: "from-yellow-400 to-yellow-600" },
    { name: "PHP", level: 85, color: "from-indigo-400 to-indigo-600" },
    { name: "React.js", level: 80, color: "from-cyan-400 to-cyan-600" },
    { name: "MySQL", level: 90, color: "from-blue-400 to-blue-600" },
    { name: "PostgreSQL", level: 88, color: "from-sky-400 to-sky-600" },
    { name: "Laravel", level: 75, color: "from-red-400 to-red-600" },
    { name: "Python", level: 83, color: "from-green-400 to-green-600" },
    { name: "Power BI", level: 79, color: "from-purple-400 to-purple-600" },
  ];

  return (
    <main className="min-h-screen text-white relative">
      {/* KEYFRAMES GLOBALES */}
      <style jsx global>{`
        @keyframes scrollLine {
          0%   { transform: translateY(-100%); opacity: 1; }
          70%  { transform: translateY(100%); opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50%      { background-position: 100% 50%; }
        }
        .text-gradient {
          background: linear-gradient(135deg, #60a5fa, #a78bfa, #60a5fa);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 4s ease-in-out infinite;
        }
        .bg-grid {
          background-image: linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .bg-glow {
          background: radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.08) 0%, transparent 60%);
        }
      `}</style>

      {/* FONDO: más oscuro */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#030510] via-[#050814] to-[#020408] -z-20" />
      <div className="fixed inset-0 bg-grid -z-10" />
      <div className="fixed inset-0 bg-glow -z-10" />

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-[#030510]/90 backdrop-blur-md border-b border-blue-400/10 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tighter">JA<span className="text-blue-400">.</span></span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#sobre-mi" className="hover:text-white transition">Sobre mí</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#proyectos" className="hover:text-white transition">Proyectos</a>
            <a href="mailto:aisallajonathan@gmail.com" className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition">Contáctame</a>
          </div>
          <button className="md:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenu ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        {mobileMenu && (
          <div className="md:hidden bg-[#030510]/95 backdrop-blur-md border-b border-blue-400/10 px-6 py-6 space-y-4">
            <a href="#sobre-mi" className="block text-gray-300 hover:text-white transition" onClick={() => setMobileMenu(false)}>Sobre mí</a>
            <a href="#skills" className="block text-gray-300 hover:text-white transition" onClick={() => setMobileMenu(false)}>Skills</a>
            <a href="#proyectos" className="block text-gray-300 hover:text-white transition" onClick={() => setMobileMenu(false)}>Proyectos</a>
            <a href="mailto:aisallajonathan@gmail.com" className="block px-5 py-2 bg-blue-600 text-white rounded-full text-center hover:bg-blue-500 transition" onClick={() => setMobileMenu(false)}>Contáctame</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden"
      >
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[100px] pointer-events-none" />

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-blue-400 tracking-[0.3em] text-xs md:text-sm mb-6 uppercase border border-blue-400/30 px-4 py-2 rounded-full"
        >
          Disponible para trabajar
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-6xl md:text-8xl lg:text-9xl font-extrabold leading-[0.95] max-w-6xl bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500"
        >
          JONATHAN<br />AISALLA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-4 text-blue-400 text-lg md:text-xl font-semibold tracking-[0.2em] uppercase"
        >
          Desarrollador Web · Ingeniero en Sistemas
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-6 text-gray-400 text-lg md:text-2xl max-w-2xl leading-relaxed"
        >
          Construyo sistemas que mejoran la experiencia del cliente y la eficiencia en la toma de decisiones.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a href="#proyectos" className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition flex items-center justify-center gap-2">
            VER PROYECTOS <ArrowRight size={18} />
          </a>
          <a href="mailto:aisallajonathan@gmail.com" className="px-8 py-4 border border-white/20 font-bold rounded-full hover:bg-white/10 transition">
            CONTÁCTAME
          </a>
        </motion.div>

        <ScrollIndicator />
      </motion.section>

      {/* STATS BAR */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="border-y border-blue-400/10 bg-blue-950/20 py-16"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-blue-400">
              <AnimatedCounter end={1} suffix="+" />
            </h3>
            <p className="text-gray-400 text-sm mt-2">Años de Experiencia</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-blue-400">
              <AnimatedCounter end={5} suffix="+" />
            </h3>
            <p className="text-gray-400 text-sm mt-2">Proyectos Completados</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-blue-400">
              <AnimatedCounter end={1} />
            </h3>
            <p className="text-gray-400 text-sm mt-2">Ingeniería en Sistemas</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-blue-400">
              <AnimatedCounter end={100} suffix="%" />
            </h3>
            <p className="text-gray-400 text-sm mt-2">Compromiso</p>
          </div>
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section
        id="sobre-mi"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-24"
      >
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-blue-400 text-sm tracking-[0.3em] uppercase mb-4 block">Sobre mí</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Ingeniero en Sistemas con <span className="text-blue-400">pasión por el código</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Soy <span className="font-semibold text-white">Jonathan Aisalla</span>, ingeniero en sistemas graduado de
              la Universidad Técnica de Cotopaxi con experiencia en desarrollo web, bases de datos y analítica de datos.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              He trabajado en desarrollo web empresarial, soporte técnico, gestión logística y visualización de datos con
              Power BI. Me apasiona crear soluciones que resuelvan problemas reales.
            </p>
            <div className="flex flex-wrap gap-3">
              {["JavaScript", "PHP", "React.js", "Laravel", "Python", "MySQL", "PostgreSQL", "Power BI", "Scrum", "Figma"].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-blue-950/30 border border-blue-400/10 rounded-full text-sm text-gray-300 hover:border-blue-400/50 hover:text-blue-400 transition"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div id="skills" className="space-y-5">
            <span className="text-blue-400 text-sm tracking-[0.3em] uppercase block mb-6">Tecnologías</span>
            {skills.map((skill, i) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                  <span className="text-sm text-gray-500">{skill.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.3, duration: 0.8 }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SERVICES */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-24 bg-blue-950/10 border-y border-blue-400/10"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-sm tracking-[0.3em] uppercase">Servicios</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">¿Qué hago?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Code size={28} className="text-blue-400" />, title: "Desarrollo Web", desc: "Aplicaciones web con React, Laravel y PHP. Interfaces modernas, rápidas y funcionales." },
              { icon: <Database size={28} className="text-green-400" />, title: "Base de Datos", desc: "Diseño y optimización de bases de datos con MySQL y PostgreSQL. Data Marts y Data Warehouses." },
              { icon: <BarChart3 size={28} className="text-purple-400" />, title: "Analítica de Datos", desc: "Dashboards interactivos en Power BI para visualización y toma de decisiones." },
              { icon: <Server size={28} className="text-yellow-400" />, title: "Soporte Técnico", desc: "Mantenimiento de sistemas, help desk y resolución de incidencias técnicas." },
              { icon: <Users size={28} className="text-pink-400" />, title: "Gestión de Proyectos", desc: "Metodologías ágiles Scrum y Kanban. Coordinación logística y control de inventarios." },
              { icon: <Globe size={28} className="text-cyan-400" />, title: "Diseño UI/UX", desc: "Prototipado en Figma. Interfaces centradas en el usuario y experiencias intuitivas." },
            ].map((service, i) => (
              <div
                key={i}
                className="p-8 bg-blue-950/20 border border-blue-400/10 rounded-2xl hover:border-blue-400/40 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="mb-5 group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* PROYECTOS */}
      <motion.section
        id="proyectos"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-24 px-6 max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <span className="text-blue-400 text-sm tracking-[0.3em] uppercase">Portafolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Trabajo Seleccionado</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { image: "/proyecto-la-economia.jpg", tags: ["Desarrollo Web", "Empresarial"], title: "Viveres La Economía", desc: "Plataforma web para el Supermercado La Economía. Creación y mantenimiento del sitio optimizando diseño y funcionalidad.", tech: ["HTML", "CSS", "JavaScript", "Vercel"], link: "https://viveres-la-economia.vercel.app/inicio.html", gradient: undefined },
            { tags: ["Analítica", "Power BI"], title: "Dashboards de Gestión", desc: "Tableros interactivos de visualización de datos para control de inventarios, logística y toma de decisiones.", tech: ["Power BI", "SQL", "Excel"], link: "#", gradient: "from-purple-500/20 to-indigo-700/20" },
            { tags: ["Base de Datos", "WMS"], title: "Sistema de Gestión Logística", desc: "Manejo e implementación de software de gestión de almacenes (WMS) y sistemas contables para coordinación de exportaciones.", tech: ["MySQL", "PostgreSQL", "Odoo"], link: "#", gradient: "from-blue-500/20 to-cyan-700/20" },
            { tags: ["Datos", "Business Intelligence"], title: "Data Warehouse & Data Marts", desc: "Construcción de modelos de datos estructurados para centralizar información operativa y facilitar reportes gerenciales.", tech: ["SQL", "Modelado de Datos", "ETL"], link: "#", gradient: "from-orange-500/20 to-red-700/20" },
          ].map((project, i) => (
            <div
              key={i}
              className="group bg-blue-950/20 border border-blue-400/10 rounded-2xl overflow-hidden hover:border-blue-400/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="h-48 border-b border-blue-400/10 overflow-hidden relative">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${project.gradient || "from-blue-900/20 to-slate-900/30"} flex items-center justify-center`}>
                    <Code size={48} className="text-white/40 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                )}
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-blue-400/10 text-blue-400 text-xs rounded-full border border-blue-400/20">{tag}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-6 flex-1">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (<span key={t} className="text-xs text-gray-500 font-mono">{t}</span>))}
                </div>
                {project.link !== "#" && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-400 font-semibold hover:text-blue-300 transition w-fit">
                    VER PROYECTO <ArrowRight size={16} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contacto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-32 px-6 relative"
      >
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/4 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-sm tracking-[0.4em] uppercase">Let's Talk</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Start a Project</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
              Have an idea? A problem to solve? Or just want to say hi? My inbox is always open — let's make something great together.
            </p>
          </div>
          <div className="text-center mb-16">
            <a href="mailto:aisallajonathan@gmail.com" className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 hover:from-blue-300 hover:to-cyan-300 transition-all duration-300">
              aisallajonathan@gmail.com
            </a>
          </div>
          <form className="space-y-6 max-w-3xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="Your Name" className="w-full bg-blue-950/30 border border-blue-400/10 rounded-lg px-5 py-4 text-white placeholder-gray-500 text-sm tracking-wide focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20 transition-all" />
              <input type="email" placeholder="Email Address" className="w-full bg-blue-950/30 border border-blue-400/10 rounded-lg px-5 py-4 text-white placeholder-gray-500 text-sm tracking-wide focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20 transition-all" />
            </div>
            <textarea rows={5} placeholder="Tell me about your project..." className="w-full bg-blue-950/30 border border-blue-400/10 rounded-lg px-5 py-4 text-white placeholder-gray-500 text-sm tracking-wide resize-none focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20 transition-all" />
            <div className="flex justify-center pt-4">
              <button type="submit" className="group px-10 py-4 bg-blue-600/20 border border-blue-400/40 text-white font-semibold rounded-lg hover:bg-blue-600/30 hover:border-blue-400/60 transition-all duration-300 tracking-[0.2em] text-sm flex items-center gap-3">
                SEND MESSAGE <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
          <div className="flex justify-center gap-5 mt-16">
            {[
                            {
                href: "https://linkedin.com",
                svg: (
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                ),
              },
              {
                href: "https://twitter.com",
                svg: (
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                ),
              },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-blue-400/10 bg-blue-950/30 flex items-center justify-center text-gray-400 hover:border-blue-400/40 hover:text-blue-400 hover:bg-blue-400/5 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  {s.svg}
                </svg>
              </a>
            ))}
          </div>
          <div className="text-center mt-20 text-gray-600 text-sm">
            <p>Quito, Ecuador · Jonathan Aisalla © {new Date().getFullYear()}</p>
          </div>
        </div>
      </motion.section>
    </main>
  );
}