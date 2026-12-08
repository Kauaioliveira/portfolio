import { profile } from "@/content/portfolio";
import { Section, SectionHeading } from "../section";

export function About() {
  return (
    <Section
      id="sobre"
      className="grid gap-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[280px_minmax(0,1fr)_320px] lg:gap-14"
    >
      <SectionHeading id="sobre" number="01" title="Sobre" />

      <p className="m-0 min-w-0 font-serif text-[19px] leading-[1.7] text-ink [overflow-wrap:break-word] sm:text-[22px]">
        Atuação full-stack de ponta a ponta — do levantamento de requisitos com o cliente à
        entrega em produção. Interfaces em <strong>React</strong>, <strong>Next.js</strong> e{" "}
        <strong>TypeScript</strong> com foco em performance e SEO; backends em{" "}
        <strong>Node.js</strong> e <strong>Python (FastAPI)</strong>, incluindo integrações com
        modelos de linguagem e busca semântica (RAG). Experiência prática com PostgreSQL, Prisma e
        Supabase, e com o ciclo completo de versionamento, revisão e deploy.
      </p>

      <ul className="m-0 list-none space-y-1 p-0 font-mono text-[12px] leading-[1.9] text-muted md:col-start-2 lg:col-start-auto">
        {profile.metaLines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </Section>
  );
}
