// Button variants matching the Stitch design system
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  iconLeft?: string;
  iconRight?: string;
}

const variants = {
  primary: "emerald-gradient-btn text-[#003828] font-semibold",
  secondary: "glass-card text-[#d9e3f6] hover:bg-white/5 transition-all border border-[#3f4944]",
  ghost: "text-[#d9e3f6] hover:bg-white/5 transition-all",
  outline: "border border-[#8bd6b6] text-[#8bd6b6] hover:bg-[#8bd6b6]/10 transition-all",
};

const sizes = {
  sm: "px-4 py-2 text-[13px] rounded-lg",
  md: "px-6 py-3 text-[14px] rounded-xl",
  lg: "px-10 py-4 text-[14px] rounded-xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled = false,
  type = "button",
  iconLeft,
  iconRight,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-semibold tracking-[0.05em] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {iconLeft && <span className="material-symbols-outlined text-[18px]">{iconLeft}</span>}
      {children}
      {iconRight && <span className="material-symbols-outlined text-[18px]">{iconRight}</span>}
    </button>
  );
}
