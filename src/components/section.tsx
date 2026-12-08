import type { ReactNode } from "react";

/** Padding e largura máxima compartilhados por todas as seções. */
export const containerClasses = "mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-16";

type SectionProps = {
  /** Âncora usada pelo menu; o título recebe `${id}-titulo`. */
  id: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`${containerClasses} border-t-2 border-ink py-14 sm:py-16 lg:py-[70px] ${className}`}
    >
      {children}
    </section>
  );
}

type SectionHeadingProps = {
  /** Número decorativo da seção, 01 a 05. */
  number: string;
  title: string;
  id: string;
};

export function SectionHeading({ number, title, id }: SectionHeadingProps) {
  return (
    <div>
      <span
        aria-hidden="true"
        className="block font-serif text-[64px] italic leading-[0.8] text-terracotta sm:text-[80px] lg:text-[96px]"
      >
        {number}
      </span>
      <h2
        id={`${id}-titulo`}
        className="mt-3 font-mono text-[13px] font-normal uppercase tracking-[1px] text-ink"
      >
        {title}
      </h2>
    </div>
  );
}

/**
 * Grade padrão das seções: uma coluna no mobile, coluna de rótulo + conteúdo
 * a partir de `md`.
 */
export const sectionGridClasses =
  "grid gap-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14";
