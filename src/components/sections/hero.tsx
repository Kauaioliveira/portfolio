import { contact, profile } from "@/content/portfolio";
import { containerClasses } from "../section";
import { ButtonLink } from "../ui/button-link";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className={`${containerClasses} grid gap-10 pb-16 pt-14 md:grid-cols-[1.3fr_0.7fr] md:items-end md:gap-14 lg:gap-16 lg:pb-[100px] lg:pt-20`}
    >
      <div>
        <p className="mb-4 font-mono text-[12px] tracking-[1px] text-terracotta sm:text-[14px] lg:mb-[18px]">
          {profile.eyebrow}
        </p>
        <h1
          id="hero-titulo"
          className="m-0 font-serif text-[clamp(44px,9vw,104px)] font-medium leading-[0.96] tracking-[-1px]"
        >
          Software
          <br />
          que sai do
          <br />
          <span className="italic text-terracotta">requisito</span> à produção.
        </h1>
      </div>
      <div className="flex flex-col gap-5 md:pb-2">
        <p className="m-0 text-[17px] leading-relaxed text-body">{profile.intro}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${contact.email}`}>Contratar →</ButtonLink>
          <ButtonLink href={contact.github} variant="outline">
            GitHub
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
