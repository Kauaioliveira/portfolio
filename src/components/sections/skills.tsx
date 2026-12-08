import { skillGroups } from "@/content/portfolio";
import { Section, SectionHeading, sectionGridClasses } from "../section";

export function Skills() {
  return (
    <Section id="skills" className={sectionGridClasses}>
      <SectionHeading id="skills" number="04" title="Skills" />

      <dl className="m-0 grid grid-cols-1 gap-0 md:grid-cols-[200px_minmax(0,1fr)]">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="grid gap-1 border-b border-ink/20 py-4 md:col-span-2 md:grid-cols-subgrid md:items-baseline md:gap-5"
          >
            <dt className="m-0 font-serif text-[19px] italic">{group.label}</dt>
            <dd className="m-0 font-mono text-[14px] leading-[1.6] text-body sm:text-[15px]">
              {group.itemsList}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
