import React, { useState, useEffect, useRef } from "react";
import profilePic from "./assets/images/profile.jpg";
import edutrackImg from "./assets/images/edutrack.jpg";
import srmTazaImg from "./assets/images/srm-taza.jpg";
import tayriPerfumesImg from "./assets/images/tayri-perfumes.png";
import { FaWhatsapp } from "react-icons/fa";
import {
  SiCss3,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Github,
  Mail,
  Download,
  ExternalLink,
  Layout,
  Database,
  ArrowUp,
  Cpu,
  Send,
  Globe,
  Server,
} from "lucide-react";

const projectLinks = {
  secteurSrmTaza: {
    live: "#",
    source: "https://github.com/omarberrhazi5/RADEETA-Management-System",
  },
  eduTrackAssets: {
    live: "#",
    source: "https://github.com/omarberrhazi5/edutrack-assets",
  },
  tayriPerfumes: {
    live: null,
    source: null,
  },
};

const contactEmail = "omarberrhazi5@gmail.com";

const socialLinks = [
  {
    name: "WhatsApp",
    href: "https://wa.me/212679622139",
    icon: "whatsapp",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/omar.ber.562",
    icon: "facebook",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@dev_symphony?_r=1&_t=ZS-99t5tKwJSvC",
    icon: "tiktok",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/omar__ber?stkn=N3R6bXQwdTZpczJv",
    icon: "instagram",
  },
  {
    name: "Gmail",
    href: `mailto:${contactEmail}`,
    icon: "gmail",
  },
];

const projectsData = [
  {
    id: 1,
    title: "Sector Management - SRM Taza",
    type: "Full Stack Web Application",
    badge: "Full Stack",
    desc: "A management system for SRM Taza sectors, customers, meters, outages, repairs, readings, and billing.",
    detail:
      "A web application for managing sectors, customers, meters, outages, repairs, readings, and billing. It also includes authentication, role management, an interactive map, and export features.",
    tech: ["Laravel", "React", "MySQL", "REST API", "Tailwind CSS", "Leaflet"],
    features: [
      "Customer management",
      "Sector management",
      "Meter management",
      "Outage management",
      "Repair management",
      "Meter readings",
      "Billing",
      "Payment management",
      "Authentication",
      "Roles and permissions",
      "Interactive Leaflet map",
      "PDF export",
      "Excel export",
    ],
    image: srmTazaImg,
    link: projectLinks.secteurSrmTaza.live,
    github: projectLinks.secteurSrmTaza.source,
  },
  {
    id: 2,
    title: "EduTrack Assets",
    type: "Full Stack Web Application",
    badge: "Full Stack",
    desc: "An asset management web application for equipment, assignments, maintenance, incidents, and users.",
    detail:
      "A full-stack web application for tracking equipment, assignments, maintenance, incidents, users, and dashboards.",
    tech: ["Laravel", "React", "MySQL", "Tailwind CSS", "REST API"],
    features: [
      "Equipment management",
      "Assignment management",
      "Maintenance management",
      "Incident management",
      "QR codes",
      "User management",
      "Dashboard",
      "Authentication",
      "Role management",
    ],
    image: edutrackImg,
    link: projectLinks.eduTrackAssets.live,
    github: projectLinks.eduTrackAssets.source,
  },
  {
    id: 3,
    title: "Tayri Perfumes",
    type: "Full Stack Web Application",
    badge: "Full Stack",
    desc: "A full-stack fragrance e-commerce storefront and order experience built with React, Tailwind CSS, a Laravel REST API, and MySQL, featuring live in-stock browsing, product filtering, customer orders, and a multi-language AI fragrance advisor.",
    detail:
      "A full-stack fragrance e-commerce storefront and order experience built with React, Tailwind CSS, a Laravel REST API, and MySQL. It offers live in-stock product browsing, filtering, customer orders, and Conseiller Tayri, a multi-language AI fragrance advisor with per-user and guest chat isolation, dir=auto RTL/LTR support, resilient upstream error and retry handling, and responsive mobile, tablet, and desktop layouts.",
    tech: ["React", "Laravel", "MySQL", "Tailwind CSS", "REST API"],
    features: [
      "Product catalog",
      "Order management",
      "AI fragrance advisor",
      "Multi-language support",
      "Per-user chat isolation",
      "Responsive UI",
    ],
    image: tayriPerfumesImg,
    link: projectLinks.tayriPerfumes.live,
    github: projectLinks.tayriPerfumes.source,
  },
];

const BrandIcon = ({ icon, size = 20 }) => {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  const icons = {
    whatsapp: <FaWhatsapp size={size} aria-hidden="true" />,
    facebook: (
      <svg {...commonProps}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
      </svg>
    ),
    tiktok: (
      <svg {...commonProps}>
        <path d="M14 3v10.5a4.5 4.5 0 1 1-4.5-4.5" />
        <path d="M14 3a6 6 0 0 0 6 6" />
      </svg>
    ),
    instagram: (
      <svg {...commonProps}>
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
    gmail: <Mail size={size} aria-hidden="true" />,
  };

  return icons[icon] || null;
};

const ProjectImage = ({ project }) =>
  project.image ? (
    <img
      src={project.image}
      alt={project.title}
      className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-64"
    />
  ) : (
    <div
      role="img"
      aria-label={`${project.title} project preview`}
      className="h-56 w-full bg-gradient-to-br from-amber-950 via-stone-900 to-black transition-transform duration-700 group-hover:scale-105 md:h-64"
    >
      <div className="flex h-full items-center justify-center border-y border-amber-200/10">
        <span className="font-serif text-4xl tracking-[0.2em] text-amber-100/80">TAYRI</span>
      </div>
    </div>
  );

const SocialIconLinks = ({ className = "" }) => (
  <div className={`flex flex-wrap items-center gap-3 ${className}`}>
    {socialLinks.map((social) => (
      <a
        key={social.name}
        href={social.href}
        target={social.href.startsWith("http") ? "_blank" : undefined}
        rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
        aria-label={social.name}
        className="w-11 h-11 glass rounded-xl flex items-center justify-center text-white/60 border border-white/10 hover:text-cyan-300 hover:border-cyan-400/40 hover:-translate-y-1 hover:shadow-[0_0_18px_rgba(6,182,212,0.22)] transition-all duration-300"
      >
        <BrandIcon icon={social.icon} size={20} />
      </a>
    ))}
  </div>
);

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
    viewport={{ once: true, amount: 0.15 }}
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
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "skills", "contact"];
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const activationLine = window.innerHeight * 0.35;
      let currentSection = "home";
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentSection = id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "py-4 glass border-b border-white/5" : "py-8 bg-transparent"
      }`}
    >
      <div className="w-full px-6 md:px-12 flex justify-between items-center">
        <motion.a
          href="#home"
          className="text-2xl font-black tracking-tighter hover:text-purple-400 transition-colors"
        >
          OB
        </motion.a>

        <div className="hidden md:flex space-x-10 text-sm font-medium tracking-widest uppercase">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? "location" : undefined}
              className={`transition-colors ${activeSection === link.id ? "text-cyan-300 opacity-100" : "opacity-80 hover:text-cyan-400 hover:opacity-100"}`}
            >
              {link.label}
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
                key={link.id}
                onClick={() => setMobileMenuOpen(false)}
                href={`#${link.id}`}
                aria-current={activeSection === link.id ? "location" : undefined}
                className={activeSection === link.id ? "text-cyan-300" : "hover:text-purple-500"}
              >
                {link.label}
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
    "I design and build modern web applications with React, Laravel, and MySQL.";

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
      <div className="w-full max-w-screen-2xl mx-auto grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-cyan-400 font-bold tracking-[0.3em] uppercase mb-4 text-sm">
            Full Stack Web Developer
          </h2>

          <h1 className="text-7xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            Omar <br />
            <span className="text-gradient">BERRHAZI</span>
          </h1>

          <p className="text-xl text-gray-400 font-light mb-4 max-w-lg min-h-[60px]">
            {typing}
            <span className="inline-block w-[2px] h-6 bg-purple-500 animate-pulse ml-1" />
          </p>

          <div className="inline-flex items-center gap-2 mb-10 px-4 py-2 glass rounded-full border border-cyan-400/20 text-cyan-300 text-sm font-semibold">
            Available for freelance work
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <MagneticButton className="w-full sm:w-auto">
              <a
                href="#projects"
                className="block w-full text-center px-5 sm:px-8 py-4 bg-gradient-neon rounded-full font-bold text-sm tracking-widest uppercase whitespace-nowrap hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all"
              >
                View My Projects
              </a>
            </MagneticButton>
            <MagneticButton className="w-full sm:w-auto">
              <a
                href="#contact"
                className="block w-full text-center px-5 sm:px-8 py-4 border border-white/20 rounded-full font-bold text-sm tracking-widest uppercase whitespace-nowrap hover:bg-white hover:text-black transition-all"
              >
                Contact Me
              </a>
            </MagneticButton>
            <MagneticButton className="w-full sm:w-auto">
              <a
                href="/Omar-Berrhazi-CV.pdf"
                download="Omar-Berrhazi-CV.pdf"
                className="flex w-full items-center justify-center gap-2 text-center px-5 sm:px-8 py-4 border border-cyan-400/40 rounded-full font-bold text-sm tracking-widest uppercase whitespace-nowrap text-cyan-300 hover:bg-cyan-400 hover:text-black transition-all"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </MagneticButton>
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative aspect-[9/11] w-full max-w-[450px] group">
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

    </section>
  );
};

const About = ({ profileImg }) => {
  const highlights = [
    {
      icon: <Layout />,
      title: "OFPPT Training",
      text: "Specialized Technician in Full Stack Digital Development.",
    },
    {
      icon: <Server />,
      title: "Full Stack Development",
      text: "Web applications with Laravel, React, MySQL, and REST APIs.",
    },
    {
      icon: <Cpu />,
      title: "Available",
      text: "Based in Morocco and available for freelance projects.",
    },
  ];

  return (
    <section id="about" className="py-32 relative px-6">
      <SectionReveal>
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <h4 className="text-purple-500 font-bold mb-4 uppercase tracking-widest text-sm">
                About
              </h4>
              <h2 className="text-5xl font-bold mb-8">
                Omar <span className="text-gradient">BERRHAZI</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed mb-10">
                I am Omar BERRHAZI, a Full Stack Web Developer specializing in
                designing and building modern web applications. Trained in Full
                Stack Digital Development at OFPPT, I work primarily with
                Laravel, React, and MySQL. I enjoy turning business needs into
                simple, modern, high-performing web applications.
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
                <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-purple-500/30 via-transparent to-cyan-400/30 blur-2xl" />
                <div className="absolute inset-0 rounded-full p-2 border-2 border-dashed border-purple-500/30 animate-[spin_20s_linear_infinite]">
                  <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400/50" />
                </div>

                <div className="absolute inset-3 rounded-full overflow-hidden border-2 border-cyan-200/30 bg-slate-950 p-1 shadow-[0_0_35px_rgba(34,211,238,0.22)]">
                  <img
                    src={profileImg}
                    alt="About Profile"
                    className="h-full w-full rounded-full object-cover grayscale transition duration-500 hover:grayscale-0"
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
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full" />
        </div>
      </SectionReveal>

      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projectsData.map((project) => (
          <SectionReveal key={project.id}>
            <motion.div
              whileHover={{ y: -10 }}
              className="glass rounded-3xl overflow-hidden group border border-white/5 hover:border-purple-500/30 transition-all duration-500 h-full"
            >
              <div className="bg-gray-900 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />

                <ProjectImage project={project} />

                <div className="absolute bottom-6 left-6 z-20">
                  <span className="inline-block text-[10px] uppercase font-bold tracking-widest bg-cyan-400/15 text-cyan-300 px-3 py-1 rounded-full mb-3">
                    {project.badge}
                  </span>
                  <h3 dir="auto" className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-xs uppercase tracking-widest text-white/50 mb-3">
                    {project.type}
                  </p>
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
                <p dir="auto" className="text-gray-400 text-sm mb-8 leading-relaxed">
                  {project.detail || project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-gray-400"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {(project.link || project.github) && (
                  <div className="flex justify-between items-center gap-4">
                    {project.link && project.link !== "#" && (
                      <a
                        href={project.link}
                        className="flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-white transition-colors"
                      >
                        View Project <ExternalLink size={14} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-bold text-white/50 hover:text-white transition-colors"
                        aria-label="Github repo"
                      >
                        Source Code <Github size={18} />
                      </a>
                    )}
                  </div>
                )}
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
      items: [
        { name: "React", icon: <SiReact /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "HTML", icon: <SiHtml5 /> },
        { name: "CSS", icon: <SiCss3 /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      ],
    },
    {
      title: "Backend",
      icon: <Server size={24} />,
      items: [
        { name: "Laravel", icon: <SiLaravel /> },
        { name: "PHP", icon: <SiPhp /> },
        { name: "Python", icon: <SiPython /> },
        { name: "REST API", icon: <SiExpress /> },
      ],
    },
    {
      title: "Database",
      icon: <Database size={24} />,
      items: [
        { name: "MySQL", icon: <SiMysql /> },
        { name: "SQL", icon: <SiSqlite /> },
        { name: "NoSQL", icon: <Database size={16} /> },
      ],
    },
    {
      title: "Tools",
      icon: <Cpu size={24} />,
      items: [
        { name: "Git", icon: <SiGit /> },
        { name: "GitHub", icon: <SiGithub /> },
        { name: "Postman", icon: <SiPostman /> },
        { name: "VS Code", icon: <VscVscode /> },
      ],
    },
  ];

  return (
    <section id="skills" className="py-32 px-6">
      <div className="container mx-auto">
        <SectionReveal>
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs">
              Core Technologies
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
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:border-white/30 hover:-translate-y-0.5 transition-all cursor-default"
                    >
                      <span className="text-sm" aria-hidden="true">{skill.icon}</span>
                      {skill.name}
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

const Contact = () => {
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setFormStatus({ type: "", message: "" });
    const formData = new FormData(form);
    const name = String(formData.get("from_name") || "").trim();
    const email = String(formData.get("reply_to") || "").trim();
    const message = String(formData.get("message") || "").trim();
    if (!name || !email || !message) {
      setFormStatus({
        type: "error",
        message: "Please enter your name, a valid email address, and a message.",
      });
      return;
    }

    const whatsappMessage = `Hello, I’d like to discuss a project.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const whatsappUrl = `https://wa.me/212679622139?text=${encodeURIComponent(whatsappMessage)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    if (!whatsappWindow) {
      setFormStatus({
        type: "error",
        message: "WhatsApp couldn't be opened automatically. Use this link to continue:",
        link: whatsappUrl,
      });
      return;
    }

    setFormStatus({
      type: "success",
      message: "WhatsApp opened with your message. Please press Send in WhatsApp to send it.",
    });
  };

  return (
  <section id="contact" className="py-32 px-6 bg-black/50">
    <div className="container mx-auto max-w-5xl">
      <div className="glass p-12 md:p-20 rounded-[3rem] border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-600/10 blur-3xl -z-10" />

        <div className="grid lg:grid-cols-2 gap-16">
          <SectionReveal>
            <h2 className="text-5xl font-bold mb-6">
              Let's Talk About <br />
              Your <span className="text-gradient">Project</span>.
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              Available for freelance projects &amp; full-time opportunities in
              web development, full-stack applications, REST APIs, dashboards,
              and web application maintenance.
            </p>

            <div className="space-y-6">
              <a
                href="https://wa.me/212679622139"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-gray-300 transition-colors hover:text-cyan-300"
              >
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-purple-400">
                  <FaWhatsapp />
                </div>
                06 79 62 21 39
              </a>

              <a
                href={`mailto:${contactEmail}`}
                className="flex items-center gap-4 text-gray-300 transition-colors hover:text-cyan-300"
              >
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-purple-400">
                  <Mail />
                </div>
                {contactEmail}
              </a>

              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-cyan-400">
                  <Globe />
                </div>
                Morocco
              </div>
            </div>

            <SocialIconLinks className="mt-8" />
          </SectionReveal>

          <SectionReveal>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  name="from_name"
                  type="text"
                  placeholder="Name"
                  autoComplete="name"
                  required
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                />
                <input
                  name="reply_to"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  required
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <input
                name="subject"
                type="text"
                placeholder="Subject"
                required
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
              />

              <textarea
                name="message"
                placeholder="Message"
                rows="5"
                required
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
              />

              <button className="w-full py-5 bg-gradient-neon rounded-xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:shadow-xl transition-all">
                Open WhatsApp <Send size={18} />
              </button>
              {formStatus.message && (
                <p role="status" aria-live="polite" className={formStatus.type === "success" ? "text-sm text-emerald-300" : "text-sm text-rose-300"}>
                  {formStatus.message}
                  {formStatus.link && (
                    <> <a className="underline" href={formStatus.link} target="_blank" rel="noopener noreferrer">Open WhatsApp</a></>
                  )}
                </p>
              )}
            </form>
          </SectionReveal>
        </div>
      </div>
    </div>
  </section>
  );
};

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
        <SocialIconLinks className="justify-center mb-6" />
        <p className="text-gray-500 text-sm tracking-widest uppercase">
          (c) 2026 Omar BERRHAZI - Full Stack Web Developer
        </p>
      </footer>

      <BackToTop />
    </>
  );
}
