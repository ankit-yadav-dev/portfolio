import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LuArrowRight, LuCheck, LuCopy, LuFileText } from "react-icons/lu";
import { profile, socials } from "../assets/profile";
import SocialLinks from "./SocialLinks";

const highlights = [
  ["MERN", "Full-stack development"],
  ["4 months", "Software internship"],
  ["B.Tech", "Information Technology"],
  ["Delhi", "India"],
];

export default function Hero() {
  const [copyStatus, setCopyStatus] = useState("");
  const reducedMotion = useReducedMotion();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus("Copy unavailable");
    }
  }

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <motion.div
        className="hero-content"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
      >
        <p className="availability"><span /> Open to software development roles</p>
        <h1 id="hero-heading">Ankit Kumar <span>Yadav</span></h1>
        <p className="hero-role">Full-stack Software Engineer</p>
        <p className="hero-description">
          I build and maintain responsive web and mobile applications with React,React Native, Node.js, PostgreSQL and MongoDB. My work includes
          AI Powered Events Booking, AI-powered image generation, and API integration for production websites.
        </p>
        <a className="button button-primary hero-cta" href="#projects">Explore My Projects <LuArrowRight /></a>
        <div className="hero-actions">
          <a className="button" href={profile.resume} download={profile.resumeFile}><LuFileText /> Resume (PDF)</a>
          <button type="button" className="button" onClick={copyEmail}>
            {copyStatus === "Email copied" ? <LuCheck /> : <LuCopy />} Copy Email
          </button>
          <SocialLinks items={socials.slice(0, 2)} />
        </div>
        <p className={copyStatus ? "copy-status" : "sr-only"} role="status">
          {copyStatus === "Copy unavailable" ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : copyStatus}
        </p>
        <ul className="hero-highlights">
          {highlights.map(([value, label]) => (
            <li key={value}><strong>{value}</strong><span>{label}</span></li>
          ))}
        </ul>
      </motion.div>
      <a className="scroll-cue" href="#skills" aria-label="Scroll to tech stack"><span /></a>
    </section>
  );
}
