"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGitAlt, FaDatabase } from "react-icons/fa";
import { SiNextdotjs, SiDjango, SiTailwindcss, SiReact } from "react-icons/si";
import { useLang } from "./LangProvider";

const skills = [
  { name: "HTML5",        icon: <FaHtml5 />,       color: "#e34f26", percent: 95 },
  { name: "CSS3",         icon: <FaCss3Alt />,      color: "#1572b6", percent: 90 },
  { name: "JavaScript",   icon: <FaJs />,           color: "#f7df1e", percent: 85 },
  { name: "React",        icon: <FaReact />,        color: "#61dafb", percent: 85 },
  { name: "Next.js",      icon: <SiNextdotjs />,    color: "#22c55e", percent: 80 },
  { name: "React Native", icon: <SiReact />,        color: "#61dafb", percent: 70 },
  { name: "Python",       icon: <FaPython />,       color: "#3776ab", percent: 75 },
  { name: "Django",       icon: <SiDjango />,       color: "#44b78b", percent: 65 },
  { name: "Tailwind CSS", icon: <SiTailwindcss />,  color: "#38bdf8", percent: 90 },
  { name: "SQL",          icon: <FaDatabase />,     color: "#f29111", percent: 70 },
  { name: "Git & GitHub", icon: <FaGitAlt />,       color: "#f05032", percent: 80 },
];

function SkillCard({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 25 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileTap={{ scale: 0.97 }}
      style={{
        background: "var(--bg)", border: "1px solid var(--border)",
        borderRadius: "14px", padding: "clamp(1rem, 3vw, 1.4rem)",
        display: "flex", flexDirection: "column", gap: "0.75rem",
        transition: "border-color 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = skill.color;
        el.style.boxShadow = `0 6px 20px ${skill.color}33`;
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border)";
        el.style.boxShadow = "none";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
        <span style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)", color: skill.color, flexShrink: 0 }}>{skill.icon}</span>
        <span style={{ fontWeight: 700, fontSize: "clamp(0.85rem, 2.5vw, 1rem)", flex: 1, minWidth: 0 }}>{skill.name}</span>
        <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: "clamp(0.8rem, 2vw, 0.9rem)", flexShrink: 0 }}>{skill.percent}%</span>
      </div>
      <div style={{ height: "6px", background: "var(--border)", borderRadius: "3px", overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.percent}%` } : {}}
          transition={{ duration: 1, delay: index * 0.06 + 0.3, ease: "easeOut" }}
          style={{ height: "100%", borderRadius: "3px", background: `linear-gradient(90deg, ${skill.color}, var(--accent))` }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const { t } = useLang();

  return (
    <section id="skills" className="section-pad" style={{ background: "var(--card)" }} ref={ref}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.h2 className="section-title"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
        >
          {t.skills.title}
        </motion.h2>
        <div className="grid-skills">
          {skills.map((skill, i) => <SkillCard key={skill.name} skill={skill} index={i} />)}
        </div>
      </div>
    </section>
  );
}
