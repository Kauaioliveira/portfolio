import { navItems, profile } from "@/content/portfolio";
import { containerClasses } from "./section";

export function SiteHeader() {
  return (
    <header className="border-b-2 border-ink">
      <div
        className={`${containerClasses} flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:py-7`}
      >
        <p className="font-mono text-[12px] uppercase tracking-[2px] sm:text-[13px]">
          {profile.masthead}
        </p>
        <nav aria-label="Seções deste site">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[1px] sm:gap-x-5 sm:text-[12px] lg:gap-x-8 lg:text-[13px]">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="border-b border-transparent pb-0.5 transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
