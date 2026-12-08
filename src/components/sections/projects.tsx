import { projects } from "@/content/portfolio";
import { Section, SectionHeading, sectionGridClasses } from "../section";

export function Projects() {
  return (
    <Section id="projetos" className={sectionGridClasses}>
      <SectionHeading id="projetos" number="03" title="Projetos" />

      <ul className="m-0 flex list-none flex-col p-0">
        {projects.map((project) => (
          <li
            key={project.title}
            className="grid gap-5 border-b border-ink py-8 md:grid-cols-[1fr_1.4fr] md:gap-10"
          >
            <h3 className="m-0 font-serif text-[24px] font-medium italic text-ink sm:text-[30px]">
              {project.title}
            </h3>
            <div>
              <p className="m-0 mb-3.5 text-[16px] leading-[1.7] text-body">
                {project.description}
              </p>
              <p className="m-0 font-mono text-[12px] uppercase tracking-[0.5px] text-terracotta">
                {project.stackList}
              </p>
              {project.links && project.links.length > 0 && (
                <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-1.5 font-mono text-[12px] uppercase tracking-[1px] text-ink underline decoration-terracotta decoration-2 underline-offset-4 transition-colors duration-150 hover:text-terracotta"
                      >
                        {link.label}
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
