import type { ReactNode, MouseEventHandler } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "outline" | "ghost" | "solid-light" | "solid-dark";
type Size = "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  type?: "button" | "submit";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

const base =
  "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-label font-medium transition-all duration-300 ease-smooth disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary-500 text-background-50 hover:bg-primary-600 hover:-translate-y-[1px]",
  outline:
    "border border-background-300/70 text-foreground-900 hover:border-primary-400/70 hover:bg-background-200/50 hover:text-foreground-950",
  ghost: "text-foreground-700 hover:text-foreground-950",
  "solid-light": "bg-background-950 text-foreground-50 hover:bg-background-900",
  "solid-dark": "bg-foreground-50 text-foreground-950 hover:bg-foreground-100",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-[14px]",
  lg: "px-6 py-3.5 text-[15px]",
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <i
          aria-hidden="true"
          className="ri-arrow-right-line text-[16px] transition-transform duration-300 group-hover/btn:translate-x-1"
        />
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}