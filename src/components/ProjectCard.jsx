import { motion, useReducedMotion } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";

export default function ProjectCard({ project, onOpen }) {
  const { title, category, image } = project;
  const reducedMotion = useReducedMotion();

  function reset(event) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  function tilt(event) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - (event.clientY - top) / height) * 6}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${((event.clientX - left) / width - 0.5) * 6}deg`);
  }

  return (
    <motion.button type="button" className="project-card" aria-haspopup="dialog"
      onClick={() => onOpen(project)} onPointerMove={tilt} onPointerLeave={reset}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}>
      {image ? <img src={image} alt="" loading="lazy" decoding="async" /> : (
        <span className="project-art" aria-hidden="true"><span>{title}</span></span>
      )}
      <span className="project-card-info"><strong>{title}</strong><span>{category}</span></span>
      <span className="project-arrow" aria-hidden="true"><LuArrowUpRight /></span>
    </motion.button>
  );
}
