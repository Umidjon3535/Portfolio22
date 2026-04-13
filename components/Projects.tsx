"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { useLang } from "./LangProvider";

const projects = [
  { title: "E-Commerce Platform", desc: { uz: "To'liq funksional onlayn do'kon. Mahsulotlar, savat, to'lov tizimi.", en: "Full-featured online store with products, cart, and payment system." }, tech: ["Next.js", "Django", "PostgreSQL", "Tailwind"], github: "https://github.com/umidjon", live: "https://example.com", color: "#22c55e" },
  { title: "Task Manager App", desc: { uz: "Vazifalarni boshqarish ilovasi. Real-time yangilanishlar, drag & drop.", en: "Task management app with real-time updates and drag & drop." }, tech: ["React", "Python", "SQLite", "CSS"], github: "https://github.com/umidjon", live: "https://example.com", color: "#3b82f6" },
  { title: "Mobile Chat App", desc: { uz: "React Native bilan qurilgan mobil chat ilovasi. WebSocket orqali real-time.", en: "Mobile chat app built with React Native. Real-time via WebSocket." }, tech: ["React Native", "Django", "WebSocket"], github: "https://github.com/umidjon", live: "https://example.com", color: "#a855f7" },
  { title: "Portfolio Website", desc: { uz: "Shaxsiy portfolio sayt. Animatsiyalar, dark/light rejim, zamonaviy dizayn.", en: "Personal portfolio with animations, dark/light mode, modern design." }, tech: ["Next.js", "Framer Motion", "Tailwind"], github: "https://github.com/umidjon", live: "https://example.com", color: "#f59e0b" },
  { title: "Blog Platform", desc: { uz: "To'liq blog platformasi. Maqolalar yozish, tahrirlash, izohlar.", en: "Full blog platform with writing, editing, and comments." }, tech: ["Next.js", "Django REST", "PostgreSQL"], github: "https://github.com/umidjon", live: "https://example.com", color: "#ef4444" },
  { title: "Weather Dashboard", desc: { uz: "Ob-havo ma'lumotlari. API integratsiya, grafiklar, shahar qidirish.", en: "Weather data dashboard with API integration, charts, city search." }, tech: ["React", "Python", "Chart.js", "API"], github: "https://github.com/umidjon", live: "https://example.com", color: "#06b6d4" },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [hovered, setHovered] = useState(false);
  const { lang, t } = useLang();

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileTap={{ scale: 0.98 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--card)", borderRadius: "16px", overflow: "hidden",
        border: `1px solid ${hovered ? project.color : "var(--border)"}`,
        boxShadow: hovered ? `0 12px 35px ${project.color}33` : "none",
        transition: "border-color 0.3s, box-shadow 0.3s",
        display: "flex", flexDirection: "column",
      }}
    >
      <div style={{ height: "4px", background: project.color, flexShrink: 0 }} />

      <a href={project.live} target="_blank" rel="noopener noreferrer"
        style={{
          display: "block", position: "relative",
          height: "clamp(120px, 20vw, 160px)",
          background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)`,
          overflow: "hidden", textDecoration: "none", flexShrink: 0,
        }}
      >
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: "clamp(2rem, 6vw, 2.5rem)", fontWeight: 900, color: project.color, opacity: 0.25, letterSpacing: "4px" }}>
            {project.title.slice(0, 2).toUpperCase()}
          </span>
        </div>

        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.2 }}
          style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.55)" }}
        >
          <span style={{
            background: project.color, color: "#fff", padding: "0.45rem 1.4rem",
            borderRadius: "30px", fontWeight: 800, fontSize: "clamp(0.85rem, 2.5vw, 1rem)",
            letterSpacing: "3px", boxShadow: `0 4px 20px ${project.color}88`,
          }}>
            LIVE
          </span>
        </motion.div>

        <span className="md:hidden" style={{
          position: "absolute", top: "10px", right: "10px",
          background: project.color, color: "#fff",
          padding: "2px 10px", borderRadius: "20px",
          fontWeight: 700, fontSize: "0.7rem", letterSpacing: "1px",
        }}>
          LIVE
        </span>
      </a>

      <div style={{ padding: "clamp(1rem, 3vw, 1.5rem)", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{ fontWeight: 700, fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)", marginBottom: "0.4rem" }}>{project.title}</h3>
        <p style={{ color: "var(--muted)", fontSize: "clamp(0.82rem, 2vw, 0.9rem)", lineHeight: 1.6, marginBottom: "0.9rem", flex: 1 }}>
          {project.desc[lang]}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "0.9rem" }}>
          {project.tech.map(tech => (
            <span key={tech} style={{
              background: `${project.color}22`, color: project.color,
              padding: "2px 9px", borderRadius: "20px",
              fontSize: "clamp(0.7rem, 1.8vw, 0.78rem)", fontWeight: 600,
            }}>{tech}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "var(--muted)", textDecoration: "none", fontSize: "clamp(0.8rem, 2vw, 0.85rem)", padding: "4px 0", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
          >
            <FiGithub /> {t.projects.github}
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "var(--muted)", textDecoration: "none", fontSize: "clamp(0.8rem, 2vw, 0.85rem)", padding: "4px 0", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = project.color)}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
          >
            <FiExternalLink /> {t.projects.live}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const { t } = useLang();

  return (
    <section id="projects" className="section-pad" ref={ref}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.h2 className="section-title"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
        >
          {t.projects.title}
        </motion.h2>
        <div className="grid-projects">
          {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
