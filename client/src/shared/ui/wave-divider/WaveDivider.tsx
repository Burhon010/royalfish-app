interface WaveDividerProps {
  /** bottom — волна снизу секции, top — сверху (перевёрнутая форма). */
  position?: "bottom" | "top";
  fill: string;
}

const PATHS = {
  bottom: "M0,40 C 240,90 480,0 720,35 C 960,70 1200,10 1440,45 L1440,110 L0,110 Z",
  top: "M0,70 C 240,20 480,110 720,75 C 960,40 1200,100 1440,65 L1440,0 L0,0 Z",
};

export function WaveDivider({ position = "bottom", fill }: WaveDividerProps) {
  return (
    <svg
      className={`wave-divider${position === "top" ? " wave-divider--top" : ""}`}
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={PATHS[position]} fill={fill} />
    </svg>
  );
}
