import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, techStack } from "../assets/techStack";
import Reveal from "./Reveal";

export default function Skills() {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(techStack[4]);
  const visibleKeys = techStack.filter((skill) => category === "All" || skill.category === category);
  const ActiveIcon = active.icon;

  function filterSkills(nextCategory) {
    setCategory(nextCategory);
    if (nextCategory !== "All" && active.category !== nextCategory) {
      setActive(techStack.find((skill) => skill.category === nextCategory));
    }
  }

  function selectByShortcut(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    const match = visibleKeys.find((skill) => skill.shortcut === event.key.toUpperCase());
    if (match) {
      event.preventDefault();
      setActive(match);
    }
  }

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <Reveal>
        <h2 className="section-title" id="skills-title">Tech Stack</h2>
        <p className="section-intro">Pick a key to explore the tools I use.</p>
        <div className="skill-filters" role="group" aria-label="Filter technologies">
          {categories.map((item) => (
            <button type="button" key={item} aria-pressed={item === category} onClick={() => filterSkills(item)}>
              {item === "All" ? `All (${techStack.length})` : item}
            </button>
          ))}
        </div>

        <div className="skill-inspector" style={{ "--skill-color": active.color }} aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={active.name} className="skill-detail"
              initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}>
              <span className="skill-symbol"><ActiveIcon aria-hidden="true" /></span>
              <div>
                <h3>{active.name} <kbd>{active.shortcut}</kbd></h3>
                <p>{active.description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="skill-deck" role="group" aria-label="Technology keyboard" onKeyDown={selectByShortcut}>
          <div className="deck-label">
            <span><i /> Ankit’s tech deck</span><span id="keyboard-hint">Hover, tap, or type a key when focused</span>
          </div>
          <div className="skill-keys" aria-describedby="keyboard-hint">
            {visibleKeys.map((skill) => (
              <button type="button" key={skill.name} className="skill-key" style={{ "--skill-color": skill.color }}
                aria-pressed={skill === active} aria-keyshortcuts={skill.shortcut}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(skill)}
                onClick={() => setActive(skill)}
              >
                <kbd aria-hidden="true">{skill.shortcut}</kbd>
                <skill.icon aria-hidden="true" />
                <span>{skill.name}</span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
