# Portfólio — Kauai de Oliveira Braga

Site de apresentação (one-page) em **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**,
renderizado no servidor e publicável como conteúdo estático.

Página única, sem JavaScript no cliente: todo o conteúdo é renderizado no servidor e sai
pronto no HTML. O texto fica num só arquivo (`src/content/portfolio.ts`), separado da
apresentação.

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (prerender estático) |
| `npm start` | Sobe o build de produção |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run check:ssr` | Confere que o conteúdo chega ao HTML do servidor |

`check:ssr` importa `src/content/portfolio.ts` — a fonte única do conteúdo — e procura cada
texto no HTML gerado (`.next/server/app/index.html`, depois de um `npm run build`). Também
valida a numeração 1–7 dos bullets de experiência, os links de contato e os links de cada
projeto. Para checar um servidor no ar:

```bash
npm run build && npm start
node scripts/check-ssr-content.mjs http://localhost:3000/
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e ajuste:

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública do site. Alimenta `metadataBase`, canonical, Open Graph e Twitter card. Sem ela, o build usa um fallback que **precisa ser trocado antes de publicar**. |

## Estrutura

```
src/
  app/
    layout.tsx            # fontes (next/font), metadata, header/footer, landmarks
    page.tsx              # composição das seções
    globals.css           # paleta e tipografia do design (@theme do Tailwind v4)
    opengraph-image.tsx   # imagem OG 1200x630 gerada com next/og
    icon.tsx              # favicon 32x32 gerado com next/og
    apple-icon.tsx        # ícone 180x180 para iOS
  assets/fonts/           # TTFs usados só na geração das imagens (OFL)
  components/
    section.tsx           # Section + SectionHeading + classes de grade
    site-header.tsx
    site-footer.tsx
    sections/             # hero, sobre, experiência, projetos, skills, contato
    ui/button-link.tsx
  content/portfolio.ts    # todo o texto do site, em um lugar só
  lib/
    current-year.ts       # ano do rodapé (cache `max`, ver comentário no arquivo)
    site-url.ts           # valida e normaliza NEXT_PUBLIC_SITE_URL
scripts/check-ssr-content.mjs
```

## Decisões

- **Mobile-first.** As colunas de largura fixa do design (280px / 320px / 200px) só entram a
  partir de `md`/`lg`; no mobile tudo vira uma coluna e o padding encolhe (`px-6` → `px-16`).
  O menu do header empilha abaixo da marca e quebra em linhas em telas estreitas. Não há
  `overflow-x: hidden` em lugar nenhum — o layout não esconde estouro.
- **Sem foto de perfil**, conforme decisão do cliente. O `check:ssr` falha se um `<img>` voltar.
- **Conteúdo no servidor.** Nada é injetado por JS no cliente: não há Client Component no site.
- **Fontes** Newsreader, Space Mono e Work Sans via `next/font/google` (self-hosted no build).
