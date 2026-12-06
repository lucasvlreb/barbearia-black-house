
import { useEffect, useRef } from "react";
import "./SpotlightCard.css";

export default function SpotlightCard({
  children,
  className = "",
  style,
  spotlightColor = "#dfb77f",
  intensity = 0.22,
  spotlightSize = 190,
  softness = 0.8,
  borderGlow = 0.7,
  theme = "dark",
  ...rest
}) {
  const rootRef = useRef(null);
  const lightRef = useRef(null);
  const edgeRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const light = lightRef.current;
    const edge = edgeRef.current;

    if (!root || !light || !edge) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frame;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let opacity = 0;
    let targetOpacity = 0;

    const draw = () => {
      const follow = reduceMotion ? 1 : 0.18;

      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      opacity += (targetOpacity - opacity) * 0.12;

      const gradient = `radial-gradient(
        circle ${spotlightSize}px at ${x}px ${y}px,
        ${spotlightColor},
        transparent ${Math.max(10, softness * 100)}%
      )`;

      light.style.background = gradient;
      light.style.opacity = opacity * intensity;

      edge.style.background = `radial-gradient(
        circle ${spotlightSize * 0.8}px at ${x}px ${y}px,
        ${spotlightColor},
        transparent 75%
      )`;

      edge.style.opacity = opacity * borderGlow;

      if (
        Math.abs(targetX - x) > 0.5 ||
        Math.abs(targetY - y) > 0.5 ||
        Math.abs(targetOpacity - opacity) > 0.01
      ) {
        frame = requestAnimationFrame(draw);
      }
    };

    const onMove = (event) => {
      const rect = root.getBoundingClientRect();

      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
      targetOpacity = 1;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    const onLeave = () => {
      targetOpacity = 0;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);

    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [spotlightColor, intensity, spotlightSize, softness, borderGlow]);

  return (
    <div
      ref={rootRef}
      className={`spotlight-card ${theme} ${className}`}
      style={style}
      {...rest}
    >
      <span
        ref={lightRef}
        className="spotlight-card__light"
        aria-hidden="true"
      />

      {children}

      <span
        className="spotlight-card__border"
        aria-hidden="true"
      />

      <span
        ref={edgeRef}
        className="spotlight-card__edge"
        aria-hidden="true"
      />
    </div>
  );
}
