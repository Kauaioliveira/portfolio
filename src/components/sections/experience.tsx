import { experience } from "@/content/portfolio";
import { Section, SectionHeading, sectionGridClasses } from "../section";

export function Experience() {
  return (
    <Section id="experiencia" className={sectionGridClasses}>
      <SectionHeading id="experiencia" number="02" title="Experiência" />

      <div>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-ink pb-4">
          <h3 className="m-0 font-serif text-[26px] font-medium sm:text-[32px]">
            {experience.company}
          </h3>
          <span className="font-mono text-[12px] text-terracotta sm:text-[13px]">
            {experience.period}
          </span>
        </div>

        <p className="mb-7 font-serif text-[15px] italic text-muted">{experience.summary}</p>

        <ol className="m-0 flex list-none flex-col gap-[18px] p-0">
          {experience.bullets.map((bullet, index) => (
            <li key={bullet} className="grid grid-cols-[28px_minmax(0,1fr)]">
              <span aria-hidden="true" className="font-mono text-[14px] text-terracotta">
                {`${index + 1}.`}
              </span>
              <p className="m-0 text-[16px] leading-[1.7] text-body">{bullet}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
