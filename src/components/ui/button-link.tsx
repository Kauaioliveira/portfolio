import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  /** `solid` = preto sólido, `outline` = contorno. */
  variant?: "solid" | "outline";
  "aria-label"?: string;
};

const baseClasses =
  "inline-flex items-center font-mono text-[13px] tracking-[1px] px-6 py-3.5 transition-colors duration-150 max-w-full break-words";

const variantClasses = {
  solid: "bg-ink text-cream uppercase hover:bg-terracotta",
  outline: "border border-ink text-ink hover:bg-ink hover:text-cream",
} as const;

/** Link em forma de botão. Links externos abrem em nova aba. */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  "aria-label": ariaLabel,
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http://") || href.startsWith("https://");

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`${baseClasses} ${variantClasses[variant]}`}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
