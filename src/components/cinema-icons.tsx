import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

const baseProps = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "cinema-icon",
});

export function ApertureIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.08" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" fillOpacity="0.14" />
      <path d="M12 3l2.8 6.2M20.2 8.5l-6.6 1.2M18.6 18.6l-4.6-4.8M9.2 14.8L12 21M3.8 15.5l6.6-1.2M5.4 5.4l4.6 4.8" />
    </svg>
  );
}

export function FilmStripIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" fill="currentColor" fillOpacity="0.09" />
      <path d="M7.5 5v14M16.5 5v14M3 9.5h4.5M16.5 9.5H21M3 14.5h4.5M16.5 14.5H21" />
    </svg>
  );
}

export function ViewfinderIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <path d="M4 8.5V6a2 2 0 0 1 2-2h2.5M15.5 4H18a2 2 0 0 1 2 2v2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5M8.5 20H6a2 2 0 0 1-2-2v-2.5" />
      <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.14" />
    </svg>
  );
}

export function LightRayIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <path
        d="M12 3.5L13.8 10.2L20.5 12L13.8 13.8L12 20.5L10.2 13.8L3.5 12L10.2 10.2Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
    </svg>
  );
}

export function CinemaPlayIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <path
        d="M7.5 5.4L18.5 12L7.5 18.6V5.4Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
    </svg>
  );
}

export function CinemaPauseIcon({ size = 14, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <rect x="6.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" fillOpacity="0.18" />
      <rect x="14" y="5" width="3.5" height="14" rx="1" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function NextSceneIcon({ size = 14, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <path d="M5.5 6.5L13.5 12L5.5 17.5V6.5Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M17.5 6.5v11" />
    </svg>
  );
}

export function DirectionArrowIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <path d="M6.5 17.5L17.5 6.5" />
      <path d="M9 6.5h8.5V15" />
    </svg>
  );
}

export function DownRightDirectionIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <path d="M6.5 6.5L17.5 17.5" />
      <path d="M17.5 9v8.5H9" />
    </svg>
  );
}

export function DriftDownIcon({ size = 15, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <path d="M12 4.5v15" />
      <path d="M7.5 15L12 19.5L16.5 15" />
    </svg>
  );
}

export function ChevronDirectionIcon({
  size = 18,
  direction = "right",
  className,
  ...props
}: IconProps & { direction?: "left" | "right" }) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      {direction === "left" ? (
        <path d="M14.5 5.5L8 12l6.5 6.5" />
      ) : (
        <path d="M9.5 5.5L16 12l-6.5 6.5" />
      )}
    </svg>
  );
}

export function CloseFrameIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} className={`cinema-icon ${className ?? ""}`} {...props}>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  );
}
