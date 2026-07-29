// Leichtgewichtiger 3D-Tilt-Effekt für Elemente mit [data-tilt].
// Reagiert auf Mausposition relativ zur Elementmitte, ohne jede externe Abhängigkeit.
// Bewusst deaktiviert bei prefers-reduced-motion und auf Touch-/Grobzeiger-Geräten
// (dort gibt es keinen Hover-Zustand, ein "klebender" Tilt nach dem Tap wäre unerwünscht).

const MAX_TILT_DEG = 10;
const RESET_TRANSFORM = "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";

export function initTilt(): void {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (prefersReducedMotion || !supportsHover) {
    return;
  }

  const elements = document.querySelectorAll<HTMLElement>("[data-tilt]");

  elements.forEach((el) => {
    let rafId = 0;
    let pendingEvent: PointerEvent | null = null;

    el.style.transition = "transform 0.4s ease";
    el.style.willChange = "auto";

    function applyTilt() {
      if (!pendingEvent) return;
      const rect = el.getBoundingClientRect();
      const px = (pendingEvent.clientX - rect.left) / rect.width; // 0..1
      const py = (pendingEvent.clientY - rect.top) / rect.height; // 0..1

      const rotateY = (px - 0.5) * 2 * MAX_TILT_DEG;
      const rotateX = (0.5 - py) * 2 * MAX_TILT_DEG;

      el.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      rafId = 0;
    }

    el.addEventListener("pointermove", (event) => {
      pendingEvent = event;
      el.style.willChange = "transform";
      if (!rafId) {
        rafId = requestAnimationFrame(applyTilt);
      }
    });

    el.addEventListener("pointerleave", () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      pendingEvent = null;
      el.style.transform = RESET_TRANSFORM;
      el.style.willChange = "auto";
    });
  });
}
