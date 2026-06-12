"use client";

import Link from "next/link";
import { Rocket, Anchor, Phone } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "sm" | "md" | "lg";
type IconType = "rocket" | "anchor" | "phone" | "none";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconType;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#0065B3] text-white hover:bg-[#005299] focus:ring-[#0065B3]",
  secondary:
    "bg-[#7BC340] text-white hover:bg-[#69a938] focus:ring-[#7BC340]",
  outline:
    "bg-transparent border-2 border-[#0065B3] text-[#0065B3] hover:bg-[#0065B3] focus:ring-[#0065B3]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const iconComponents: Record<IconType, React.ReactNode> = {
  rocket: <Rocket className="w-5 h-5" />,
  anchor: <Anchor className="w-5 h-5" />,
  phone: <Phone className="w-5 h-5" />,
  none: null,
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  icon = "none",
  className = "",
  disabled = false,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {iconComponents[icon]}
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
    >
      {iconComponents[icon]}
      {children}
    </button>
  );
}
