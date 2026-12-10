import { Link } from "react-router-dom";

type LogoProps = {
  className?: string;
  size?: "sm" | "md";
};

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const textSize = size === "sm" ? "text-[17px]" : "text-[19px] lg:text-[20px]";

  return (
    <Link
      to="/"
      aria-label="MCDigital — strona główna"
      className={`group inline-flex items-center gap-2 whitespace-nowrap transition-opacity duration-300 hover:opacity-80 ${className}`}
    >
      <span className={`font-heading ${textSize} font-extrabold tracking-[-0.04em] leading-none`}>
        MC
        <span className="font-medium tracking-[-0.01em] opacity-60">Digital</span>
      </span>
      <span
        aria-hidden="true"
        className="mt-[3px] h-[5px] w-[5px] rounded-full bg-primary-500 transition-transform duration-500 group-hover:scale-150"
      />
    </Link>
  );
}