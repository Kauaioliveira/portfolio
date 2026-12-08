/**
 * URL pública do site, usada em `metadataBase`, Open Graph e canonical.
 * Defina `NEXT_PUBLIC_SITE_URL` no ambiente de deploy (ver `.env.example`).
 */
const FALLBACK_SITE_URL = "https://kauai-portfolio.vercel.app";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL;

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL inválida: "${raw}". Informe uma URL absoluta, por exemplo https://seudominio.com`,
    );
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL deve usar http ou https, recebido "${parsed.protocol}" em "${raw}".`,
    );
  }

  // Sem barra final, para não duplicar com os caminhos relativos do metadata.
  return parsed.origin + parsed.pathname.replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl();
