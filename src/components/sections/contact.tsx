import { contact } from "@/content/portfolio";
import { Section, SectionHeading, sectionGridClasses } from "../section";
import { ButtonLink } from "../ui/button-link";

export function Contact() {
  return (
    <Section id="contato" className={`${sectionGridClasses} lg:pb-[60px] lg:pt-[90px]`}>
      <SectionHeading id="contato" number="05" title="Contato" />

      <div>
        <p className="m-0 mb-7 max-w-[680px] font-serif text-[clamp(30px,4.5vw,56px)] font-medium leading-[1.1]">
          Aberto a oportunidades remotas full-stack.{" "}
          <span className="italic text-terracotta">Vamos conversar.</span>
        </p>

        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href={`mailto:${contact.email}`} aria-label={`Enviar e-mail para ${contact.email}`}>
            {contact.email}
          </ButtonLink>
          <ButtonLink
            href={contact.phoneHref}
            variant="outline"
            aria-label={`Ligar para ${contact.phoneLabel}`}
          >
            {contact.phoneLabel}
          </ButtonLink>
          <ButtonLink href={contact.linkedin} variant="outline">
            LinkedIn
          </ButtonLink>
          <ButtonLink href={contact.github} variant="outline">
            GitHub
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
