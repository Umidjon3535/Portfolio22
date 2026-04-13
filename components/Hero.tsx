"use client";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaTelegram } from "react-icons/fa";
import { useLang } from "./LangProvider";

export default function Hero() {
  const { t } = useLang();

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        padding: "5rem 1.2rem 2rem", textAlign: "center",
        position: "relative", overflow: "hidden",
      }}
    >
      <div style={{
        position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)",
        width: "min(500px, 90vw)", height: "min(500px, 90vw)",
        background: "radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "560px", margin: "0 auto" }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          style={{
            width: "clamp(100px, 25vw, 140px)", height: "clamp(100px, 25vw, 140px)",
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--accent), #166534)",
            margin: "0 auto 1.2rem",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "clamp(2rem, 8vw, 3rem)", fontWeight: 800, color: "#fff",
            border: "3px solid var(--accent)",
            boxShadow: "0 0 30px rgba(34,197,94,0.4)",
          }}
        >
          U
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ color: "var(--accent)", fontWeight: 600, marginBottom: "0.4rem", letterSpacing: "2px", fontSize: "clamp(0.75rem, 2.5vw, 0.9rem)" }}
        >
          {t.hero.greeting}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ fontSize: "clamp(1.8rem, 7vw, 3.5rem)", fontWeight: 800, marginBottom: "0.4rem", lineHeight: 1.15 }}
        >
          Nuriddinov <span style={{ color: "var(--accent)" }} className="glow">Umidjon</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          style={{ fontSize: "clamp(1rem, 3.5vw, 1.3rem)", fontWeight: 400, color: "var(--muted)", marginBottom: "1.2rem" }}
        >
          {t.hero.role}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ maxWidth: "480px", margin: "0 auto 1.8rem", color: "var(--muted)", lineHeight: 1.7, fontSize: "clamp(0.88rem, 2.5vw, 1rem)" }}
        >
          {t.hero.desc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          style={{ display: "flex", gap: "0.8rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "1.8rem" }}
        >
          <a href="#projects" style={{
            background: "var(--accent)", color: "#fff", padding: "0.75rem 1.6rem",
            borderRadius: "8px", textDecoration: "none", fontWeight: 600,
            fontSize: "clamp(0.85rem, 2.5vw, 1rem)",
            boxShadow: "0 4px 15px rgba(34,197,94,0.3)", whiteSpace: "nowrap",
            transition: "transform 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
          >
            {t.hero.viewProjects}
          </a>
          <a href="#contact" style={{
            border: "1px solid var(--accent)", color: "var(--accent)", padding: "0.75rem 1.6rem",
            borderRadius: "8px", textDecoration: "none", fontWeight: 600,
            fontSize: "clamp(0.85rem, 2.5vw, 1rem)", whiteSpace: "nowrap",
            transition: "background 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(34,197,94,0.1)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            {t.hero.contact}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          style={{ display: "flex", gap: "1.2rem", justifyContent: "center" }}
        >
          {[
            { icon: <FiGithub />, href: "https://github.com/Umidjon3535" },
            { icon: <FaTelegram />, href: "https://t.me/Umidjon3535" },
            { icon: <FiLinkedin />, href: "#" },
            { icon: <FiMail />, href: "mailto:nuriddinovu79@gmail.com" },
          ].map((s, i) => (
            <motion.a key={i} href={s.href} target="_blank"
              whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}
              style={{ color: "var(--muted)", fontSize: "clamp(1.3rem, 4vw, 1.5rem)", transition: "color 0.2s", padding: "4px" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
