"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiCalendar, FiMapPin, FiAward, FiCode } from "react-icons/fi";
import { useLang } from "./LangProvider";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { t } = useLang();

  const stats = [
    { icon: <FiCode />, label: t.about.stats.exp, value: "3+" },
    { icon: <FiAward />, label: t.about.stats.cert, value: "2+" },
    { icon: <FiCalendar />, label: t.about.stats.born, value: "2005" },
    { icon: <FiMapPin />, label: t.about.stats.city, value: "Samarqand" },
  ];

  return (
    <section id="about" className="section-pad" style={{ maxWidth: "1100px", margin: "0 auto" }} ref={ref}>
      <motion.h2 className="section-title"
        initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
      >
        {t.about.title}
      </motion.h2>

      <div className="grid-2col">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem", fontSize: "clamp(0.9rem, 2.5vw, 1.05rem)" }}>
            {t.about.p1}
          </p>
          <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem", fontSize: "clamp(0.9rem, 2.5vw, 1.05rem)" }}>
            {t.about.p2}
          </p>
          <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "clamp(0.9rem, 2.5vw, 1.05rem)" }}>
            {t.about.p3}
          </p>
          <motion.a href="#contact" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-block", marginTop: "1.5rem",
              background: "var(--accent)", color: "#fff",
              padding: "0.75rem 1.8rem", borderRadius: "8px",
              textDecoration: "none", fontWeight: 600,
              boxShadow: "0 4px 15px rgba(34,197,94,0.3)",
              fontSize: "clamp(0.85rem, 2.5vw, 1rem)",
            }}
          >
            {t.about.cv}
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.35 }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.9rem" }}
        >
          {stats.map((s, i) => (
            <motion.div key={i} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              style={{
                background: "var(--card)", border: "1px solid var(--border)",
                borderRadius: "12px", padding: "clamp(1rem, 3vw, 1.5rem)",
                textAlign: "center", transition: "border-color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
            >
              <div style={{ color: "var(--accent)", fontSize: "clamp(1.2rem, 4vw, 1.5rem)", marginBottom: "0.4rem" }}>{s.icon}</div>
              <div style={{ fontSize: "clamp(1.4rem, 5vw, 1.8rem)", fontWeight: 800, color: "var(--accent)" }}>{s.value}</div>
              <div style={{ color: "var(--muted)", fontSize: "clamp(0.72rem, 2vw, 0.85rem)", marginTop: "0.2rem" }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
