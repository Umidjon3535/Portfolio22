"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { FaTelegram, FaGithub, FaLinkedin } from "react-icons/fa";

const contactInfo = [
  { icon: <FiMail />, label: "Email", value: "umidjon@email.com", href: "mailto:umidjon@email.com" },
  { icon: <FaTelegram />, label: "Telegram", value: "@umidjon", href: "https://t.me/umidjon" },
  { icon: <FiMapPin />, label: "Manzil", value: "Samarqand, O'zbekiston", href: "#" },
];

const socials = [
  { icon: <FaGithub />, href: "https://github.com/umidjon", label: "GitHub" },
  { icon: <FaTelegram />, href: "https://t.me/umidjon", label: "Telegram" },
  { icon: <FaLinkedin />, href: "https://linkedin.com/in/umidjon", label: "LinkedIn" },
  { icon: <FiMail />, href: "mailto:umidjon@email.com", label: "Email" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" style={{ padding: "6rem 2rem", background: "var(--card)" }} ref={ref}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Bog&apos;lanish
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem" }}>
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "2rem" }}>
              Loyiha yoki hamkorlik bo&apos;yicha murojaat qilishingiz mumkin.
              Har doim javob beraman.
            </p>

            {contactInfo.map((c, i) => (
              <motion.a
                key={i}
                href={c.href}
                whileHover={{ x: 5 }}
                style={{
                  display: "flex", alignItems: "center", gap: "1rem",
                  marginBottom: "1.2rem", textDecoration: "none",
                  color: "var(--text)",
                }}
              >
                <span style={{
                  width: "42px", height: "42px", borderRadius: "10px",
                  background: "rgba(34,197,94,0.1)", border: "1px solid var(--accent)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--accent)", fontSize: "1.1rem", flexShrink: 0,
                }}>
                  {c.icon}
                </span>
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{c.label}</div>
                  <div style={{ fontWeight: 600 }}>{c.value}</div>
                </div>
              </motion.a>
            ))}

            <div style={{ display: "flex", gap: "0.8rem", marginTop: "1.5rem" }}>
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  whileHover={{ scale: 1.15, color: "var(--accent)" }}
                  aria-label={s.label}
                  style={{
                    width: "40px", height: "40px", borderRadius: "10px",
                    border: "1px solid var(--border)", display: "flex",
                    alignItems: "center", justifyContent: "center",
                    color: "var(--muted)", fontSize: "1.1rem", transition: "all 0.2s",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "var(--accent)";
                    el.style.background = "rgba(34,197,94,0.1)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "var(--border)";
                    el.style.background = "transparent";
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {["Ismingiz", "Email manzilingiz"].map((placeholder, i) => (
              <input
                key={i}
                type={i === 1 ? "email" : "text"}
                placeholder={placeholder}
                required
                style={{
                  background: "var(--bg)", border: "1px solid var(--border)",
                  borderRadius: "10px", padding: "0.85rem 1rem",
                  color: "var(--text)", fontSize: "0.95rem", outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => (e.target.style.borderColor = "var(--accent)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
            ))}
            <textarea
              placeholder="Xabaringiz..."
              required
              rows={5}
              style={{
                background: "var(--bg)", border: "1px solid var(--border)",
                borderRadius: "10px", padding: "0.85rem 1rem",
                color: "var(--text)", fontSize: "0.95rem", outline: "none",
                resize: "vertical", transition: "border-color 0.2s",
              }}
              onFocus={e => (e.target.style.borderColor = "var(--accent)")}
              onBlur={e => (e.target.style.borderColor = "var(--border)")}
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: sent ? "#166534" : "var(--accent)",
                color: "#fff", border: "none", borderRadius: "10px",
                padding: "0.9rem", fontWeight: 700, fontSize: "1rem",
                cursor: "pointer", display: "flex", alignItems: "center",
                justifyContent: "center", gap: "0.5rem",
                transition: "background 0.3s",
                boxShadow: "0 4px 15px rgba(34,197,94,0.3)",
              }}
            >
              <FiSend /> {sent ? "Yuborildi ✓" : "Yuborish"}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
