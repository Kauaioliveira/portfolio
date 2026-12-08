import { cacheLife } from "next/cache";

/**
 * Ano corrente para o aviso de copyright.
 *
 * Com Cache Components ligado, ler a hora atual direto em um Server Component
 * quebra o prerender. O valor fica em uma entrada de cache `max`: o HTML segue
 * estático e o ano é reavaliado quando o cache é invalidado.
 * Ver node_modules/next/dist/docs/messages/blocking-prerender-current-time.md
 */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}
