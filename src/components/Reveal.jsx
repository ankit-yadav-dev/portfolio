import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, className, delay = 0 }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: reducedMotion ? 0 : 0.48, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
