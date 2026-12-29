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
  period: "Set 2025 — Atual · Remoto",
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
      "Gerenciador financeiro pessoal com criptografia ponta a ponta. Importa extratos e faturas, consolida os gastos por categoria e cifra tudo com AES-256 dentro do navegador — o servidor nunca vê dado legível, e a chave só existe em memória durante a sessão. Roda offline como aplicativo instalável, sincroniza entre aparelhos no modo nuvem e tem kit de recuperação de 12 palavras que gira a chave de verdade. Também puxa conta e faturas do banco por Open Finance e sugere categoria para o que sobrou em Outros — as duas desligadas por padrão, e mascarando CPF, CNPJ e telefone antes de qualquer envio.",
    stackList:
      "React 19 · TypeScript · Vite · Tailwind · Supabase · Cloudflare Workers · Playwright",
    links: [
      { href: "https://financas-pro-8hq.pages.dev", label: "Ver no ar" },
      {
        href: "https://github.com/Kauaioliveira/financas-pro",
        label: "Código",
      },
    ],
  },
  {
    title: "Nexus ERP",
    description:
      "ERP web multiusuário para lojas: ponto de venda, clientes, fornecedores, pedidos de compra, estoque com custo médio, contas a pagar e a receber, fluxo de caixa e relatórios de margem. A emissão fiscal fica atrás de um adaptador plugável e roda em fila assíncrona, para que a venda não trave enquanto a nota é processada — e o ambiente de homologação é o padrão, não a exceção. Monorepo com API em NestJS e front em Next.js, empacotado em imagens Docker com integração contínua.",
    stackList:
      "NestJS · Next.js 16 · TypeScript · Prisma · PostgreSQL · Redis/BullMQ · Docker",
    links: [
      { href: "https://github.com/Kauaioliveira/Nexus-ERP", label: "Código" },
    ],
  },
  {
    title: "TaskWeave",
    description:
      "Gestão de tarefas em Kanban com vários espaços de trabalho e permissão por papel. Convite tem link copiável, prazo de validade e revogação; excluir um espaço exige confirmação explícita. O quadro move cartões de forma otimista, marca prazo vencido e a vencer, e as rotas de API respondem 401 em vez de redirecionar para a tela de login — o que mantém o cliente capaz de tratar o erro. Em produção, com monitoramento de erros e testes de ponta a ponta.",
    stackList:
      "Next.js · TypeScript · Prisma · PostgreSQL · Playwright · Sentry",
    links: [
      { href: "https://taskweave-two.vercel.app", label: "Ver no ar" },
      { href: "https://github.com/Kauaioliveira/taskweave", label: "Código" },
    ],
  },
  {
    title: "Kurio — Marketplace de NFTs",
    description:
      "Loja com catálogo, carrinho e compra completa, feita para provar o tratamento de falha que costuma ficar de fora de projeto de vitrine. Tentar de novo depois de um tempo esgotado recupera o mesmo pedido pela chave de idempotência, sem cobrar duas vezes; se o preço muda durante a revisão, a confirmação trava até a cotação ser atualizada; se a sessão expira no checkout, o login volta ao mesmo ponto com o formulário preservado. Cada cenário de falha é acionável no próprio app, porque a API e os eventos em tempo real são simulados na camada de rede.",
    stackList:
      "React 19 · TypeScript · TanStack Router/Query · Socket.IO · MSW · Zod · Playwright",
    links: [
      {
        href: "https://nft-marketplace-rho-weld.vercel.app",
        label: "Ver no ar",
      },
      {
        href: "https://github.com/Kauaioliveira/nft-marketplace",
        label: "Código",
      },
    ],
  },
  {
    title: "Chubasa",
    description:
      "Assistente de voz que fica ouvindo o microfone, acorda com uma palavra-chave, confere se a voz é mesmo a do dono e responde falando. Detecção da palavra-chave, verificação de locutor, transcrição e síntese de fala rodam na própria máquina: só o texto do pedido sai dali. Enquanto está falando, para de escutar a palavra-chave, para não se ativar com a própria voz.",
    stackList:
      "Python · Reconhecimento de fala · Verificação de locutor · Síntese de voz · CI em Windows e Linux",
    links: [
      { href: "https://github.com/Kauaioliveira/chubasa", label: "Código" },
    ],
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Frontend",
    itemsList:
      "React · Next.js · TypeScript · Tailwind CSS · TanStack Query · PWA e offline",
  },
  {
    label: "Backend & APIs",
    itemsList:
      "Node.js · NestJS · Python · FastAPI · Java/Spring Boot · APIs REST · JWT e papéis de acesso",
  },
  {
    label: "IA & Dados",
    itemsList: "RAG · Busca semântica · pgvector · Integração com LLMs",
  },
  {
    label: "Banco & Infraestrutura",
    itemsList:
      "PostgreSQL · Prisma · Supabase · Redis e filas · Docker · Cloudflare Workers",
  },
  {
    label: "Qualidade & Práticas",
    itemsList:
      "Playwright · Vitest · GitHub Actions · Code review · Criptografia no cliente · SEO técnico · Performance web",
  },
];
