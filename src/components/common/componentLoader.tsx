import { ColorsEnum } from "src/core/enums/BusinessSupport.enum";

interface ComponentLoaderProps {
  color?: ColorsEnum;
}

const colorClasses: Record<ColorsEnum, string> = {
  [ColorsEnum.Primary]:   "text-primary",
  [ColorsEnum.Secondary]: "text-secondary",
  [ColorsEnum.Danger]:    "text-danger",
  [ColorsEnum.Success]:   "text-success",
  [ColorsEnum.Warning]:   "text-warning",
  [ColorsEnum.Accent]:    "text-accent",
  [ColorsEnum.Muted]:     "text-muted",
  [ColorsEnum.White]:     "text-white",
  [ColorsEnum.Gradual]:   "text-primary",
};

// Pre-calculated dot positions around a circle (r=14, center=20,20, viewBox 40x40)
const dotPositions = [
  { cx: 20.0, cy: 6.0  },  // top           — dimmest (opacity 1/8)
  { cx: 29.9, cy: 10.1 },  // top-right
  { cx: 34.0, cy: 20.0 },  // right
  { cx: 29.9, cy: 29.9 },  // bottom-right
  { cx: 20.0, cy: 34.0 },  // bottom
  { cx: 10.1, cy: 29.9 },  // bottom-left
  { cx: 6.0,  cy: 20.0 },  // left
  { cx: 10.1, cy: 10.1 },  // top-left      — brightest (opacity 8/8)
];

function ComponentLoader({ color = ColorsEnum.Primary }: ComponentLoaderProps) {
  return (
    <div className={`flex items-center justify-center ${colorClasses[color]}`}>
      <svg className="w-10 h-10 animate-spin" viewBox="0 0 40 40" fill="none">
        {dotPositions.map((pos, i) => (
          <circle
            key={i}
            cx={pos.cx}
            cy={pos.cy}
            r={2.8}
            fill="currentColor"
            opacity={(i + 1) / 8}
          />
        ))}
      </svg>
    </div>
  );
}

export default ComponentLoader;
