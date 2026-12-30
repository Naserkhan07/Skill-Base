import React from "react";

export interface BrandLogoProps {
  /** Size variant */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Display mode */
  variant?: "full" | "icon";
  /** Theme context: dark background (white text) or light background (dark text) */
  theme?: "dark" | "light" | "auto";
  /** Optional click handler or navigation */
  onClick?: () => void;
  /** Optional showTagline flag for backwards compatibility */
  showTagline?: boolean;
  /** Optional tagline text */
  tagline?: string;
  /** Additional custom classNames */
  className?: string;
  /** Custom image style */
  style?: React.CSSProperties;
}

export function BrandIcon({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src="/skillbase-icon.png"
      alt="SkillBase"
      width={size}
      height={size}
      className={`brand-icon-img object-contain select-none transition-transform duration-300 ${className}`}
      loading="eager"
      decoding="async"
    />
  );
}

export default function BrandLogo({
  size = "md",
  variant = "full",
  theme = "auto",
  onClick,
  className = "",
  style,
}: BrandLogoProps) {
  // Height metrics tailored for the 896x255 aspect ratio (~3.51 : 1)
  const heightClasses = {
    xs: "h-6",
    sm: "h-8",
    md: "h-10",
    lg: "h-14",
    xl: "h-20",
  };

  const iconSizes = {
    xs: 24,
    sm: 30,
    md: 38,
    lg: 52,
    xl: 72,
  };

  const isClickable = Boolean(onClick);

  // If icon-only variant is requested
  if (variant === "icon") {
    return (
      <div
        onClick={onClick}
        className={`brand-logo-wrap inline-flex items-center justify-center select-none ${
          isClickable ? "cursor-pointer hover:scale-105 active:scale-95 transition-transform" : ""
        } ${className}`}
        role={isClickable ? "button" : undefined}
        tabIndex={isClickable ? 0 : undefined}
        style={style}
        aria-label="SkillBase"
      >
        <BrandIcon size={iconSizes[size]} />
      </div>
    );
  }

  // Full logo with the exact 3D emblem + "SkillBase" + "LEARN • PRACTICE • BUILD"
  const logoSrc =
    theme === "light"
      ? "/skillbase-logo-light.png"
      : theme === "dark"
      ? "/skillbase-logo-dark.png"
      : "/skillbase-logo-dark.png"; // default to dark-optimized for top nav / dark theme

  return (
    <div
      onClick={onClick}
      className={`brand-logo-wrap inline-flex items-center select-none ${
        isClickable ? "cursor-pointer hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all" : ""
      } ${className}`}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      style={style}
      aria-label="SkillBase"
    >
      <img
        src={logoSrc}
        alt="SkillBase - Learn • Practice • Build"
        className={`brand-logo-img w-auto object-contain transition-transform duration-300 ${heightClasses[size]}`}
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
