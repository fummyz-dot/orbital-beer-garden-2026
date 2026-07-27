import type { CSSProperties, AnimationEvent } from "react";
import { createPortal } from "react-dom";
import { CountdownRocketIcon } from "./CountdownRocketIcon";

type RocketLaunchOverlayProps = {
  startX: number;
  startY: number;
  variant: "header" | "mobile";
  onComplete: () => void;
};

type RocketLaunchStyle = CSSProperties & {
  "--rocket-start-x": string;
  "--rocket-start-y": string;
};

export function RocketLaunchOverlay({
  startX,
  startY,
  variant,
  onComplete,
}: RocketLaunchOverlayProps) {
  if (typeof document === "undefined") return null;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const style: RocketLaunchStyle = {
    "--rocket-start-x": `${startX}px`,
    "--rocket-start-y": `${startY}px`,
  };

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onComplete();
    }
  };

  return createPortal(
    <div
      className={`rocket-launch-overlay rocket-launch-overlay--${variant}${
        prefersReducedMotion
          ? " rocket-launch-overlay--reduced-motion"
          : ""
      }`}
      style={style}
      aria-hidden="true"
      onAnimationEnd={handleAnimationEnd}
    >
      <span className="rocket-launch-overlay__trail" />
      <CountdownRocketIcon className="rocket-launch-overlay__rocket" />
      <span className="rocket-launch-overlay__flame" />
    </div>,
    document.body,
  );
}
