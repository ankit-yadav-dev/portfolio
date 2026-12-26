import { useEffect, useRef } from "react";

const caps = [
  ["JS", "#e89b1f"], ["</>", "#268ad9"], ["CSS", "#8246c8"], ["⚛", "#15adcc"], ["{}", "#18aa74"], ["SQL", "#eb5c3a"],
  ["N", "#3576a4"], ["↗", "#078cbc"], ["API", "#319957"], ["✦", "#9459df"], ["Git", "#da5747"], ["DB", "#17794c"],
];

export default function SceneBackdrop() {
  const field = useRef(null);
  const stage = useRef(null);
  const canvasHost = useRef(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mousePreference = window.matchMedia("(pointer: fine)");
    const backdrop = field.current;
    const stageElement = stage.current;
    const host = canvasHost.current;
    const scenes = [
      { id: "home", x: -1, y: -4, angle: 0.18, opacity: 1 },
      { id: "skills", x: -13, y: 1, angle: 0.26, opacity: 0.43 },
      { id: "projects", x: -19, y: 0, angle: 0.13, opacity: 0.52 },
      { id: "contact", x: 6, y: 8, angle: 0.43, opacity: 0.86 },
    ].map((scene) => ({ ...scene, element: document.getElementById(scene.id) }));
    const state = { x: 0, y: 0, angle: 0.18, visible: true };
    let keyboard;
    let disposed = false;
    let frame = 0;

    function update() {
      const height = window.innerHeight;
      const scene = scenes.find(({ element }) => {
        const bounds = element?.getBoundingClientRect();
        return bounds && bounds.top < height * 0.65 && bounds.bottom > height * 0.5;
      });

      state.visible = Boolean(scene);
      backdrop.dataset.scene = scene?.id ?? "none";
      backdrop.style.setProperty("--scene-opacity", scene?.opacity ?? 0);
      stageElement.style.setProperty("--scene-x", `${scene?.x ?? 0}vw`);
      stageElement.style.setProperty("--scene-y", `${scene?.y ?? 0}vh`);
      state.angle = scene?.angle ?? 0;
      keyboard?.updateVisibility();
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    function onPointer(event) {
      if (!mousePreference.matches || motionPreference.matches || event.pointerType === "touch") return;
      state.x = event.clientX / window.innerWidth * 2 - 1;
      state.y = event.clientY / window.innerHeight * 2 - 1;
      stageElement.style.setProperty("--pointer-x", `${state.x * 13}px`);
      stageElement.style.setProperty("--pointer-y", `${state.y * 9}px`);
    }

    function resetPointer() {
      state.x = 0;
      state.y = 0;
      stageElement.style.setProperty("--pointer-x", "0px");
      stageElement.style.setProperty("--pointer-y", "0px");
    }

    async function updateMotion() {
      if (motionPreference.matches) {
        keyboard?.dispose();
        keyboard = undefined;
        return;
      }
      try {
        const { mountKeyboard } = await import("./keyboardScene");
        if (!disposed && !motionPreference.matches && !keyboard) {
          keyboard = mountKeyboard(host, caps, state);
        }
      } catch {
        // The CSS keyboard remains visible if WebGL cannot start.
      }
    }

    update();
    updateMotion();
    motionPreference.addEventListener("change", updateMotion);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", resetPointer);
    return () => {
      disposed = true;
      keyboard?.dispose();
      cancelAnimationFrame(frame);
      motionPreference.removeEventListener("change", updateMotion);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
    };
  }, []);

  return (
    <div className="scene-backdrop" ref={field} aria-hidden="true">
      <div className="scene-stage" ref={stage}>
        <div className="scene-canvas" ref={canvasHost} />
        <div className="scene-fallback">
          {caps.map(([label, color]) => <span key={label} style={{ "--cap": color }}>{label}</span>)}
        </div>
      </div>
    </div>
  );
}
