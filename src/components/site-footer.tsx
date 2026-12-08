import { profile } from "@/content/portfolio";
import { getCurrentYear } from "@/lib/current-year";

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-ink px-6 py-6 text-center font-mono text-[10px] leading-relaxed text-muted sm:text-[11px]">
      © {year} {profile.name} — {profile.location}
    </footer>
  );
}
