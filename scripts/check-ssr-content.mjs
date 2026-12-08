/**
 * Verifica que o conteúdo do site chega ao HTML renderizado no servidor
 * (e não via JS no cliente).
 *
 * Os textos esperados vêm de `src/content/portfolio.ts`, a fonte única do
 * conteúdo. Antes vinham do design de referência, mas o site evoluiu além
 * dele de propósito — manter o design como referência fazia a checagem
 * quebrar a cada mudança de texto.
 *
 * Uso:
 *   node scripts/check-ssr-content.mjs                        # prerender do build
 *   node scripts/check-ssr-content.mjs http://localhost:3000  # servidor no ar
 *   node scripts/check-ssr-content.mjs caminho/para/x.html    # arquivo avulso
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import {
  contact,
  experience,
  projects,
  skillGroups,
} from "../src/content/portfolio.ts";

const PRERENDER = join(process.cwd(), ".next", "server", "app", "index.html");

/** Todo texto de conteúdo que precisa estar no HTML do servidor. */
function expectedTexts() {
  const texts = [
    ...experience.bullets,
    ...projects.flatMap((project) => [
      project.title,
      project.description,
      project.stackList,
    ]),
    ...skillGroups.flatMap((group) => [group.label, group.itemsList]),
  ];

  if (texts.length === 0) {
    throw new Error("Nenhum texto extraído de src/content/portfolio.ts.");
  }

  return texts;
}

/** Links que precisam estar no HTML: contato e os de cada projeto. */
function expectedLinks() {
  return [
    `mailto:${contact.email}`,
    contact.phoneHref,
    contact.github,
    contact.linkedin,
    ...projects.flatMap((project) =>
      (project.links ?? []).map((link) => link.href),
    ),
  ];
}

async function loadHtml() {
  const target = process.argv[2];

  if (target && /^https?:\/\//.test(target)) {
    let response;
    try {
      response = await fetch(target);
    } catch (error) {
      throw new Error(
        `Não consegui acessar ${target} (${error.cause?.code ?? error.message}). ` +
          'O servidor está no ar? Rode "npm run build && npm start".',
      );
    }
    if (!response.ok) {
      throw new Error(`GET ${target} respondeu ${response.status}`);
    }
    return { html: await response.text(), source: target };
  }

  const file = target ?? PRERENDER;
  try {
    return { html: await readFile(file, "utf8"), source: file };
  } catch {
    throw new Error(
      target
        ? `Não consegui ler ${file}.`
        : `${file} não existe. Rode "npm run build" primeiro.`,
    );
  }
}

/** Remove tags/comentários e decodifica as entidades que o React gera. */
function toPlainText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ");
}

const { html, source } = await loadHtml().catch((error) => {
  console.error(`ERRO: ${error.message}`);
  process.exit(1);
});

// O React separa nós de texto adjacentes com <!-- -->.
const htmlNoComments = html.replace(/<!--[\s\S]*?-->/g, "");
const plain = toPlainText(html);
const expected = expectedTexts();

const failures = [];

for (const text of expected) {
  if (!plain.includes(text.replace(/\s+/g, " "))) {
    failures.push(`faltando no HTML do servidor: "${text.slice(0, 70)}…"`);
  }
}

// A numeração dos bullets precisa sair 1..7 (no design renderizava 0..6).
const numbers = [...htmlNoComments.matchAll(/text-terracotta"\s*>\s*(\d+)\./g)].map((m) =>
  Number(m[1]),
);
const expectedNumbers = [1, 2, 3, 4, 5, 6, 7];
if (numbers.join(",") !== expectedNumbers.join(",")) {
  failures.push(`numeração dos bullets: esperado ${expectedNumbers.join(",")}, veio ${numbers.join(",") || "nada"}`);
}

// Contatos e links de projeto preservados.
for (const link of expectedLinks()) {
  if (!html.includes(link)) {
    failures.push(`link ausente: ${link}`);
  }
}

// Nenhuma foto/avatar de pessoa deve voltar ao HTML.
if (/<img\b/i.test(html)) {
  failures.push("o HTML contém <img>; o design aprovado não tem imagem de pessoa");
}

console.log(`Fonte verificada: ${source}`);
console.log(`Textos de conteúdo conferidos: ${expected.length}`);
console.log(`Links conferidos: ${expectedLinks().length}`);
console.log(`Numeração dos bullets: ${numbers.join(", ") || "(nenhuma)"}`);

if (failures.length > 0) {
  console.error(`\nFALHOU (${failures.length}):`);
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log("\nOK: conteúdo, numeração e links presentes no HTML do servidor.");
