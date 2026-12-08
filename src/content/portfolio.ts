/**
 * Conteúdo único do portfólio: todo o texto do site mora aqui, separado da
 * apresentação. `npm run check:ssr` importa este arquivo e confere que cada
 * texto aparece no HTML renderizado no servidor.
 */

export type NavItem = {
  href: string;
  label: string;
};

export type ProjectLink = {
  href: string;
  label: string;
};

export type Project = {
  title: string;
  description: string;
  stackList: string;
  /** Demonstração no ar, repositório — o que der para abrir e conferir. */
  links?: readonly ProjectLink[];
};

export type SkillGroup = {
  label: string;
  itemsList: string;
};

export const profile = {
  name: "Kauai de Oliveira Braga",
  role: "Desenvolvedor Full-Stack",
  location: "Rio Grande do Sul, Brasil",
  masthead: "Dossiê profissional",
  eyebrow: "Kauai de Oliveira Braga — Rio Grande do Sul, Brasil",
  intro:
    "Desenvolvedor full-stack focado em produtos web reais: interfaces em React e Next.js, backends em Node.js e Python, e sistemas com IA aplicada a dados de negócio.",
  metaLines: [
    "Localização — Rio Grande do Sul, BR",
    "Formação — Ciência da Computação, Estácio (em andamento)",
    "Idiomas — Português (nativo)",
  ],
} as const;

export const contact = {
  email: "kauaioliveira@outlook.com",
  phoneHref: "tel:+5551982754022",
  phoneLabel: "(51) 98275-4022",
  github: "https://github.com/Kauaioliveira",
  linkedin: "https://linkedin.com/in/kauaioliveira",
} as const;

export const navItems: readonly NavItem[] = [
  { href: "#sobre", label: "Sobre" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#skills", label: "Skills" },
  { href: "#contato", label: "Contato" },
];

export const experience = {
  company: "Storm Studio",
  period: "2026 — Atual · Remoto",
  summary:
    "Estúdio de produtos digitais que entrega landing pages, sistemas web sob medida e ferramentas internas com IA.",
  bullets: [
    "Desenvolvi landing pages de alta performance com Next.js e React, aplicando SSR/SSG e otimização de SEO — estrutura semântica, metadados, Open Graph e imagens otimizadas.",
    "Implementei interfaces responsivas mobile-first com TypeScript e Tailwind CSS, construindo componentes reutilizáveis que aceleraram a entrega de novas páginas.",
    "Construí APIs REST em Node.js e Python (FastAPI), definindo contratos de dados, validação de entrada e tratamento de erros.",
    "Prototipei um assistente financeiro com RAG sobre documentos internos (FastAPI, LangChain e PostgreSQL/pgvector), com autenticação JWT e papéis de acesso, para validar busca semântica e consultas em linguagem natural antes de investir no produto.",
    "Modelei e integrei bases de dados em PostgreSQL com Prisma e Supabase, incluindo autenticação, versionamento de schema e consultas otimizadas.",
    "Conduzi o levantamento de requisitos diretamente com clientes, traduzindo necessidades de negócio em escopo técnico.",
    "Mantive o fluxo de trabalho em Git/GitHub com branches, pull requests e revisão de código, garantindo histórico rastreável.",
  ],
} as const;

export const projects: readonly Project[] = [
  {
    title: "FinançasPro",
    description:
      "Gerenciador financeiro pessoal com criptografia ponta a ponta. Importa extratos bancários e faturas de cartão, consolida os gastos por categoria e cifra tudo com AES-256 dentro do navegador — o servidor nunca vê dado legível, e a chave só existe em memória durante a sessão. Roda offline como aplicativo instalável, tem modo nuvem opcional para sincronizar entre aparelhos e um kit de recuperação de 12 palavras que gira a chave de verdade ao ser renovado.",
    stackList: "React 19 · TypeScript · Vite · Tailwind · Supabase · Cloudflare",
    links: [
      { href: "https://financas-pro-8hq.pages.dev", label: "Ver no ar" },
      {
        href: "https://github.com/Kauaioliveira/financas-pro",
        label: "Código",
      },
    ],
  },
  {
    title: "Landing pages institucionais",
    description:
      "Páginas de alta conversão em Next.js e TypeScript, com renderização no servidor, SEO técnico, design responsivo e formulários integrados — do layout ao deploy.",
    stackList: "Next.js · TypeScript · SSR/SSG · Tailwind",
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Frontend",
    itemsList: "React · Next.js · TypeScript · JavaScript · Tailwind CSS · HTML/CSS",
  },
  {
    label: "Backend & APIs",
    itemsList: "Node.js · Python · FastAPI · APIs REST · Autenticação",
  },
  { label: "IA & Dados", itemsList: "RAG · Busca semântica · Integração com LLMs" },
  {
    label: "Banco de Dados",
    itemsList: "PostgreSQL · Prisma · Supabase · Modelagem de dados",
  },
  {
    label: "Práticas",
    itemsList: "Git · GitHub · Code review · SEO técnico · Performance web · Deploy",
  },
];
