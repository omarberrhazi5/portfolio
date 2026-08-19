import React, { useState, useEffect, useRef } from "react";
import profilePic from "./assets/images/profile.jpg";

// ✅ Project Images (PUT YOUR 6 IMAGES HERE)
import p1 from "./assets/projects/p1.jpg";
import p2 from "./assets/projects/p2.jpg";
import p3 from "./assets/projects/p3.jpg";
import p4 from "./assets/projects/p4.jpg";
import p5 from "./assets/projects/p5.jpg";
import p6 from "./assets/projects/p6.jpg";

import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Layout,
  Database,
  ChevronDown,
  ArrowUp,
  Cpu,
  Send,
  Globe,
  Server,
} from "lucide-react";

// --- DATA: Projects ---
const projectsData = [
  {
    id: 1,
    title: "Task Manager Pro",
    desc: "Advanced productivity dashboard with drag-and-drop task management.",
    tech: ["React", "Redux", "Tailwind"],
    image: p1,
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "E-commerce Dashboard",
    desc: "Full-scale admin panel with real-time analytics and inventory tracking.",
    tech: ["Laravel", "MySQL", "React"],
    image: p2,
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Restaurant Landing Page",
    desc: "Modern, high-conversion landing page for high-end dining experiences.",
    tech: ["React", "Framer Motion"],
    image: p3,
    link: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Student CRUD App",
    desc: "A robust educational management system focused on speed and simplicity.",
    tech: ["Bootstrap", "PHP", "MySQL"],
    image: p4,
    link: "#",
    github: "#",
  },
  {
    id: 5,
    title: "Portfolio v1",
    desc: "The predecessor to this site, exploring experimental 3D UI layouts.",
    tech: ["React", "GSAP"],
    image: p5,
    link: "#",
    github: "#",
  },
  {
    id: 6,
    title: "Chat App UI",
    desc: "Real-time messaging interface with multi-theme support and rich media.",
    tech: ["React", "Tailwind", "Firebase"],
    image: p6,
    link: "#",
    github: "#",
  },
];

// --- STYLES ---
const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

    :root {
      --bg-dark: #050505;
      --accent-purple: #8b5cf6;
      --accent-cyan: #06b6d4;
      --glass: rgba(255, 255, 255, 0.03);
      --glass-border: rgba(255, 255, 255, 0.1);
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: 'Inter', sans-serif;
      scroll-behavior: smooth;
    }

    body {
      background: var(--bg-dark);
      color: #fff;
      overflow-x: hidden;
    }

    .cursor-dot {
      width: 8px;
      height: 8px;
      background-color: #fff;
      border-radius: 50%;
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      mix-blend-mode: difference;
      transform: translate3d(-100px, -100px, 0);
    }

    .cursor-ring {
      width: 40px;
      height: 40px;
      border: 1px solid var(--accent-purple);
      border-radius: 50%;
      position: fixed;
      pointer-events: none;
      z-index: 9998;
      transition: width 0.3s, height 0.3s, background-color 0.3s;
      transform: translate3d(-100px, -100px, 0);
    }

    .glass {
      background: var(--glass);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--glass-border);
    }

    .neon-border {
      box-shadow: 0 0 15px rgba(139, 92, 246, 0.3);
      border: 1px solid rgba(139, 92, 246, 0.5);
    }

    .text-gradient {
      background: linear-gradient(to right, #fff, #a78bfa, #22d3ee);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .bg-gradient-neon {
      background: linear-gradient(45deg, var(--accent-purple), var(--accent-cyan));
    }

    .spotlight {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      background: radial-gradient(
        600px circle at var(--x) var(--y),
        rgba(139, 92, 246, 0.08),
        transparent 80%
      );
    }

    .blob {
      position: fixed;
      width: 500px;
      height: 500px;
      filter: blur(80px);
      border-radius: 50%;
      z-index: -1;
      opacity: 0.15;
      animation: float 20s infinite alternate;
    }

    .animation-delay-2000 { animation-delay: 2s; }

    @keyframes float {
      from { transform: translate(0, 0) scale(1); }
      to { transform: translate(100px, 50px) scale(1.1); }
    }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #050505; }
    ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--accent-purple); }

    .magnetic-wrap { display: inline-block; }
  `}</style>
);

// --- REUSABLE COMPONENTS ---
const SectionReveal = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const MagneticButton = ({ children, className = "" }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`magnetic-wrap ${className}`}
    >
      {children}
    </motion.div>
  );
};

// --- CORE COMPONENTS ---
const Preloader = () => (
  <motion.div
    className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center"
    exit={{ opacity: 0, transition: { duration: 1 } }}
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="mb-8"
    >
      <h1 className="text-6xl font-black text-white tracking-tighter">OB</h1>
    </motion.div>

    <div className="w-48 h-[2px] bg-white/10 relative overflow-hidden rounded-full">
      <motion.div
        className="absolute inset-0"
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        style={{
          background: "linear-gradient(90deg, transparent, #8b5cf6, transparent)",
        }}
      />
    </div>
  </motion.div>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Home", "About", "Projects", "Skills", "Contact"];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "py-4 glass border-b border-white/5" : "py-8 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.a
          href="#home"
          className="text-2xl font-black tracking-tighter hover:text-purple-400 transition-colors"
        >
          OB
        </motion.a>

        <div className="hidden md:flex space-x-10 text-sm font-medium tracking-widest uppercase">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:text-cyan-400 transition-colors opacity-80 hover:opacity-100"
            >
              {link}
            </a>
          ))}
        </div>

        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden text-white"
          aria-label="Open menu"
        >
          <div className="w-6 h-[2px] bg-white mb-1.5" />
          <div className="w-6 h-[2px] bg-white" />
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] glass flex flex-col items-center justify-center space-y-8 text-2xl"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-10 right-10 text-4xl"
              aria-label="Close menu"
            >
              &times;
            </button>

            {navLinks.map((link) => (
              <a
                key={link}
                onClick={() => setMobileMenuOpen(false)}
                href={`#${link.toLowerCase()}`}
                className="hover:text-purple-500"
              >
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ profileImg }) => {
  const [typing, setTyping] = useState("");
  const fullText =
    "I build modern, fast and scalable web applications with React & Laravel.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyping(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative pt-20 px-6 overflow-hidden"
    >
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-cyan-400 font-bold tracking-[0.3em] uppercase mb-4 text-sm">
            Full-Stack Developer
          </h2>

          <h1 className="text-7xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            Omar <br />
            <span className="text-gradient">Berrhazi</span>
          </h1>

          <p className="text-xl text-gray-400 font-light mb-10 max-w-lg h-[60px]">
            {typing}
            <span className="inline-block w-[2px] h-6 bg-purple-500 animate-pulse ml-1" />
          </p>

          <div className="flex gap-4 flex-wrap">
            <MagneticButton>
              <a
                href="#projects"
                className="px-8 py-4 bg-gradient-neon rounded-full font-bold text-sm tracking-widest uppercase hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all"
              >
                View Projects
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#contact"
                className="px-8 py-4 border border-white/20 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-all"
              >
                Contact Me
              </a>
            </MagneticButton>
          </div>

          <div className="flex gap-6 mt-12 opacity-50">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple-400 hover:opacity-100 transition-all"
              aria-label="Github"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple-400 hover:opacity-100 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:omarberrhazi5@outlook.com"
              className="hover:text-purple-400 hover:opacity-100 transition-all"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-[320px] h-[400px] md:w-[450px] md:h-[550px] group">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-cyan-500/20 blur-2xl rounded-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute -inset-1 bg-gradient-to-tr from-purple-500/50 to-cyan-500/50 rounded-3xl blur opacity-20 group-hover:opacity-40" />
            <div className="relative h-full w-full rounded-3xl border border-white/10 overflow-hidden glass">
              <img
                src={profileImg}
                alt="Omar Berrhazi"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 cursor-pointer"
        onClick={() => document.getElementById("about")?.scrollIntoView()}
        role="button"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const About = ({ profileImg }) => {
  const highlights = [
    {
      icon: <Layout />,
      title: "Clean UI/UX",
      text: "Pixel-perfect implementation of modern design systems.",
    },
    {
      icon: <Server />,
      title: "Laravel REST APIs",
      text: "Secure, performant and well-documented backend services.",
    },
    {
      icon: <Cpu />,
      title: "Redux State",
      text: "Managing complex application logic with scalable state.",
    },
  ];

  return (
    <section id="about" className="py-32 relative px-6">
      <SectionReveal>
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <h4 className="text-purple-500 font-bold mb-4 uppercase tracking-widest text-sm">
                Background
              </h4>
              <h2 className="text-5xl font-bold mb-8">
                Crafting Digital{" "}
                <span className="text-gradient">Masterpieces</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed mb-10">
                I’m Omar Berrhazi, a passionate full-stack developer focused on
                building clean user interfaces and powerful backend systems. I
                enjoy turning complex ideas into simple, modern and performant web
                applications.
              </p>

              <div className="grid gap-6">
                {highlights.map((h, i) => (
                  <div
                    key={i}
                    className="flex gap-6 p-6 glass rounded-2xl hover:neon-border transition-all duration-500 group"
                  >
                    <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
                      {h.icon}
                    </div>
                    <div>
                      <h5 className="font-bold mb-1">{h.title}</h5>
                      <p className="text-sm text-gray-500">{h.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-[300px] h-[300px]">
                <div className="absolute inset-0 rounded-full p-2 border-2 border-dashed border-purple-500/30 animate-[spin_20s_linear_infinite]">
                  <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400/50" />
                </div>

                <div className="absolute inset-3 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl glass">
                  <img
                    src={profileImg}
                    alt="About Profile"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
};

const Projects = () => (
  <section id="projects" className="py-32 bg-black/50 px-6">
    <div className="container mx-auto">
      <SectionReveal>
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full" />
        </div>
      </SectionReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <SectionReveal key={project.id}>
            <motion.div
              whileHover={{ y: -10 }}
              className="glass rounded-3xl overflow-hidden group border border-white/5 hover:border-purple-500/30 transition-all duration-500"
            >
              <div className="h-64 bg-gray-900 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />

                {/* ✅ PROJECT IMAGE FROM YOUR ASSETS */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute bottom-6 left-6 z-20">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <div className="flex gap-2 flex-wrap">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] uppercase font-bold tracking-widest bg-white/10 px-2 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8">
                <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                  {project.desc}
                </p>

                <div className="flex justify-between items-center">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-white transition-colors"
                  >
                    Live Demo <ExternalLink size={14} />
                  </a>
                  <a
                    href={project.github}
                    className="text-white/50 hover:text-white transition-colors"
                    aria-label="Github repo"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Globe size={24} />,
      items: ["React", "Redux Toolkit", "Tailwind", "Bootstrap 5"],
    },
    {
      title: "Backend",
      icon: <Server size={24} />,
      items: ["Laravel", "REST APIs", "PHP", "Node.js"],
    },
    {
      title: "Database",
      icon: <Database size={24} />,
      items: ["MySQL", "MongoDB", "PostgreSQL"],
    },
    {
      title: "Tools",
      icon: <Cpu size={24} />,
      items: ["Git", "VS Code", "Postman", "Docker"],
    },
  ];

  return (
    <section id="skills" className="py-32 px-6">
      <div className="container mx-auto">
        <SectionReveal>
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-4">
              Technical <span className="text-gradient">Arsenal</span>
            </h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs">
              Modern Tech Stack
            </p>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <SectionReveal key={i}>
              <div className="glass p-10 rounded-[2.5rem] h-full flex flex-col items-center text-center hover:neon-border transition-all duration-500">
                <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  {cat.icon}
                </div>
                <h4 className="text-2xl font-bold mb-6">{cat.title}</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:border-white/30 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-32 px-6 bg-black/50">
    <div className="container mx-auto max-w-5xl">
      <div className="glass p-12 md:p-20 rounded-[3rem] border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-600/10 blur-3xl -z-10" />

        <div className="grid lg:grid-cols-2 gap-16">
          <SectionReveal>
            <h2 className="text-5xl font-bold mb-6">
              Let's build <br />
              something <span className="text-gradient">Great</span>.
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              Currently open for new projects and collaborations. If you have an
              idea, let's bring it to life.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-purple-400">
                  <Mail />
                </div>
                omarberrhazi5@outlook.com
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-cyan-400">
                  <Globe />
                </div>
                Morocco
              </div>
            </div>
          </SectionReveal>

          <SectionReveal>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <textarea
                placeholder="Message"
                rows="5"
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
              />

              <button className="w-full py-5 bg-gradient-neon rounded-xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:shadow-xl transition-all">
                Send Message <Send size={18} />
              </button>
            </form>
          </SectionReveal>
        </div>
      </div>
    </div>
  </section>
);

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      const { clientX, clientY } = e;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${clientX - 20}px, ${clientY - 20}px, 0)`;
      }
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-neon z-[60] origin-left"
      style={{ scaleX }}
    />
  );
};

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", toggle);
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-10 right-10 w-14 h-14 glass rounded-full flex items-center justify-center text-purple-400 z-50 hover:neon-border transition-all"
          aria-label="Back to top"
        >
          <ArrowUp />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// --- MAIN APP ---
export default function App() {
  const [loading, setLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [profileImg] = useState(profilePic);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000);

    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);

    return () => {
      clearTimeout(t);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <>
      <CustomStyles />
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>

      <div
        className="spotlight"
        style={{ "--x": `${mousePos.x}px`, "--y": `${mousePos.y}px` }}
      />

      <div className="blob bg-purple-600 top-[-10%] left-[-10%]" />
      <div className="blob bg-cyan-600 bottom-[-10%] right-[-10%] animation-delay-2000" />

      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero profileImg={profileImg} />
        <About profileImg={profileImg} />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer className="py-12 border-t border-white/5 text-center px-6">
        <p className="text-gray-500 text-sm tracking-widest uppercase">
          © 2026 Omar Berrhazi — Built with React + Tailwind + Framer
        </p>
      </footer>

      <BackToTop />
    </>
  );
}