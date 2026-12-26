import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuFileText, LuMoon, LuSun } from "react-icons/lu";
import { profile, socials } from "../assets/profile";
import SocialLinks from "./SocialLinks";

const links = [
  ["About", "about"], ["Tech Stack", "skills"], ["Experience", "experience"],
  ["Projects", "projects"], ["Education", "educations"], ["Contact", "contact"],
];

function initialTheme() {
  try {
    return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(initialTheme);
  const [active, setActive] = useState("home");
  const menuButton = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The current theme still applies when local storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const sections = ["home", "skills", "experience", "projects", "about", "educations", "contact"];
      const current = sections.findLast((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 135;
      });
      setActive(current ?? "home");
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const renderLink = ([label, id]) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>
      {label}
    </a>
  );

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="site-nav" aria-label="Primary">
        <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}>Ankit Yadav<span>.</span></a>
        <div className="nav-links">{links.map(renderLink)}</div>
        <div className="nav-actions">
          <button
            type="button" className="icon-button theme-button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <LuMoon /> : <LuSun />}
          </button>
          <div className="nav-external">
            <a className="button nav-resume" href={profile.resume} download={profile.resumeFile}><LuFileText /> Resume</a>
            <SocialLinks items={socials.slice(0, 1)} />
          </div>
          <button ref={menuButton} type="button" className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls={menuOpen ? "site-menu" : undefined} onClick={() => setMenuOpen(!menuOpen)}>
            <span>{menuOpen ? "Close" : "Menu"}</span><i aria-hidden="true" />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav id="site-menu" className="menu-panel" aria-label="Site menu"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
          >
            {[["Home", "home"], ...links].map(renderLink)}
            <a href={profile.resume} download={profile.resumeFile} onClick={() => setMenuOpen(false)}>Download resume <LuFileText /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
