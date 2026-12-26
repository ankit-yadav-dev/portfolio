import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LuArrowUpRight, LuX } from "react-icons/lu";
import { projects } from "../assets/assets";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const origin = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const modal = dialog.current;
    if (!selected || !modal) return;
    modal.showModal();
    document.body.classList.add("dialog-open");
    return () => {
      if (modal.open) modal.close();
      document.body.classList.remove("dialog-open");
    };
  }, [selected]);

  function openProject(project) {
    origin.current = document.activeElement;
    setSelected(project);
  }

  function closeProject() {
    setSelected(null);
    origin.current?.focus();
  }

  return (
    <section id="projects" className="section wide-section projects-section" aria-labelledby="projects-title">
      <Reveal>
        <h2 className="section-title" id="projects-title">Projects</h2>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.title} project={project} onOpen={openProject} />)}
        </div>
        <details className="other-projects">
          <summary>More projects</summary>
          <div className="project-grid">
            {projects.slice(3).map((project) => <ProjectCard key={project.title} project={project} onOpen={openProject} />)}
          </div>
        </details>
      </Reveal>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title"
        onClose={closeProject} onClick={(event) => event.target === event.currentTarget && dialog.current.close()}>
        {selected && (
          <motion.article className="project-detail"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}>
            <form method="dialog"><button type="submit" className="icon-button dialog-close" aria-label="Close project"><LuX /></button></form>
            <h3 id="project-dialog-title">{selected.title}</h3>
            <p className="project-category">{selected.category}</p>
            {selected.tech?.length > 0 && (
              <ul className="tags project-tags">
                {selected.tech.map((technology, index) => {
                  const Icon = selected.icons?.[index];
                  return <li key={technology}>{Icon && <Icon aria-hidden="true" />}{technology}</li>;
                })}
              </ul>
            )}
            <p className="project-description">{selected.description}</p>
            {(selected.demo || selected.code) && (
              <div className="project-links">
                {selected.demo && <a className="button button-primary" href={selected.demo} target="_blank" rel="noreferrer">Live Demo <LuArrowUpRight /></a>}
                {selected.code && <a className="button" href={selected.code} target="_blank" rel="noreferrer">Source Code <LuArrowUpRight /></a>}
              </div>
            )}
            {selected.features && <><h4>Project features</h4><ul className="project-features">{selected.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></>}
            {selected.image && <img className="project-preview" src={selected.image} alt={`${selected.title} interface preview`} />}
          </motion.article>
        )}
      </dialog>
    </section>
  );
}
