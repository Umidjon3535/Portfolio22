"use client";
import { useTheme } from "./ThemeProvider";
import { useLang } from "./LangProvider";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { theme, toggle: toggleTheme } = useTheme();
  const { lang, t, toggle: toggleLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const navLinks = [
    { key: "home",     label: t.nav.home },
    { key: "about",    label: t.nav.about },
    { key: "skills",   label: t.nav.skills },
    { key: "projects", label: t.nav.projects },
    { key: "contact",  label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section detection
      const sections = navLinks.map(l => document.getElementById(l.key));
      const scrollY = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.offsetTop <= scrollY) {
          setActive(navLinks[i].key);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  return (
    <>
      {/* ── DESKTOP NAVBAR (md and above) ── */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden md:flex"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
          height: "64px",
          alignItems: "center",
          padding: "0 clamp(1.5rem, 4vw, 2.5rem)",
          background: scrolled
            ? theme === "dark" ? "rgba(10,10,10,0.95)" : "rgba(255,255,255,0.95)"
            : theme === "dark" ? "rgba(10,10,10,0.6)" : "rgba(255,255,255,0.6)",
          backdropFilter: "blur(16px)",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          transition: "background 0.3s, border-color 0.3s",
        }}
      >
        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActive("home")}
          style={{ fontWeight: 800, fontSize: "1.25rem", color: "var(--accent)", textDecoration: "none", flexShrink: 0 }}
        >
          &lt;Umidjon /&gt;
        </motion.a>

        {/* Links */}
        <ul style={{ display: "flex", gap: "clamp(1rem, 2.5vw, 2rem)", listStyle: "none", margin: "0 auto", padding: 0 }}>
          {navLinks.map((l) => (
            <li key={l.key}>
              <a
                href={`#${l.key}`}
                onClick={() => setActive(l.key)}
                style={{
                  color: active === l.key ? "var(--accent)" : "var(--text)",
                  textDecoration: "none", fontWeight: 500,
                  fontSize: "clamp(0.85rem, 1.5vw, 0.95rem)",
                  transition: "color 0.2s", position: "relative", padding: "4px 0",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={e => (e.currentTarget.style.color = active === l.key ? "var(--accent)" : "var(--text)")}
              >
                {l.label}
                {active === l.key && (
                  <motion.span layoutId="underline" style={{
                    position: "absolute", bottom: "-2px", left: 0, right: 0,
                    height: "2px", background: "var(--accent)", borderRadius: "1px",
                  }} />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <motion.button whileTap={{ scale: 0.9 }} onClick={toggleLang}
            style={{
              background: "none", border: "1px solid var(--border)", borderRadius: "8px",
              padding: "5px 10px", cursor: "pointer", color: "var(--text)",
              fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.5px", lineHeight: 1,
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--accent)"; el.style.color = "var(--accent)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.color = "var(--text)"; }}
          >
            {lang === "uz" ? "EN" : "UZ"}
          </motion.button>

          <motion.button whileTap={{ scale: 0.9 }} onClick={toggleTheme}
            style={{
              background: "none", border: "1px solid var(--border)", borderRadius: "8px",
              padding: "6px 10px", cursor: "pointer", color: "var(--accent)",
              fontSize: "1rem", display: "flex", alignItems: "center",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent)")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </motion.button>
        </div>
      </motion.nav>

      {/* ── MOBILE BOTTOM NAV (below md) ── */}
      <MobileBottomNav
        navLinks={navLinks}
        active={active}
        setActive={setActive}
        theme={theme}
        toggleTheme={toggleTheme}
        lang={lang}
        toggleLang={toggleLang}
      />
    </>
  );
}

/* ─────────────────────────────────────────────
   Mobile bottom navigation — app-like
───────────────────────────────────────────── */
type MobileNavProps = {
  navLinks: { key: string; label: string }[];
  active: string;
  setActive: (k: string) => void;
  theme: string;
  toggleTheme: () => void;
  lang: string;
  toggleLang: () => void;
};

function MobileBottomNav({ navLinks, active, setActive, theme, toggleTheme, lang, toggleLang }: MobileNavProps) {
  const icons: Record<string, string> = {
    home:     "🏠",
    about:    "👤",
    skills:   "⚡",
    projects: "💼",
    contact:  "✉️",
  };

  return (
    <>
      {/* Top mini-bar: logo + theme + lang */}
      <div
        className="flex md:hidden"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
          height: "52px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 1rem",
          background: theme === "dark" ? "rgba(10,10,10,0.92)" : "rgba(255,255,255,0.92)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <a href="#home" onClick={() => setActive("home")}
          style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--accent)", textDecoration: "none" }}
        >
          &lt;Umidjon /&gt;
        </a>

        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          {/* Lang */}
          <button onClick={toggleLang} style={{
            background: "none", border: "1px solid var(--border)", borderRadius: "7px",
            padding: "4px 9px", cursor: "pointer", color: "var(--text)",
            fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.5px",
          }}>
            {lang === "uz" ? "EN" : "UZ"}
          </button>
          {/* Theme */}
          <button onClick={toggleTheme} style={{
            background: "none", border: "1px solid var(--border)", borderRadius: "7px",
            padding: "5px 9px", cursor: "pointer", color: "var(--accent)",
            fontSize: "0.95rem", display: "flex", alignItems: "center",
          }}>
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
        </div>
      </div>

      {/* Bottom tab bar */}
      <nav
        className="flex md:hidden"
        style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
          height: "64px",
          display: "flex", alignItems: "stretch",
          background: theme === "dark" ? "rgba(10,10,10,0.97)" : "rgba(255,255,255,0.97)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid var(--border)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {navLinks.map((l) => {
          const isActive = active === l.key;
          return (
            <a
              key={l.key}
              href={`#${l.key}`}
              onClick={() => setActive(l.key)}
              style={{
                flex: 1, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: "3px", textDecoration: "none",
                color: isActive ? "var(--accent)" : "var(--muted)",
                position: "relative", transition: "color 0.2s",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              {/* Active pill background */}
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    layoutId="tab-pill"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    style={{
                      position: "absolute",
                      top: "6px",
                      width: "40px", height: "28px",
                      background: "rgba(34,197,94,0.15)",
                      borderRadius: "10px",
                    }}
                  />
                )}
              </AnimatePresence>

              <motion.span
                animate={{ scale: isActive ? 1.15 : 1, y: isActive ? -1 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                style={{ fontSize: "1.25rem", lineHeight: 1, position: "relative", zIndex: 1 }}
              >
                {icons[l.key]}
              </motion.span>

              <span style={{
                fontSize: "0.6rem", fontWeight: isActive ? 700 : 500,
                letterSpacing: "0.3px", lineHeight: 1,
                position: "relative", zIndex: 1,
              }}>
                {l.label}
              </span>

              {/* Active dot */}
              {isActive && (
                <motion.span
                  layoutId="tab-dot"
                  style={{
                    position: "absolute", bottom: "6px",
                    width: "4px", height: "4px", borderRadius: "50%",
                    background: "var(--accent)",
                  }}
                />
              )}
            </a>
          );
        })}
      </nav>
    </>
  );
}
