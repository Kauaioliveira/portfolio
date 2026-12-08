/**
 * Verifica que o conteúdo do design aprovado chega ao HTML renderizado no
 * servidor (e não via JS no cliente).
 *
 * Os textos esperados são extraídos de `design-ref/Portfolio Kauai.dc.html`,
 * o arquivo-fonte do design, para que a checagem não dependa do código do site.
 *
 * Uso:
 *   node scripts/check-ssr-content.mjs                        # prerender do build
 *   node scripts/check-ssr-content.mjs http://localhost:3000  # servidor no ar
 *   node scripts/check-ssr-content.mjs caminho/para/x.html    # arquivo avulso
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const DESIGN_REF = join(process.cwd(), "design-ref", "Portfolio Kauai.dc.html");
const PRERENDER = join(process.cwd(), ".next", "server", "app", "index.html");

/** Texto dos arrays do design (strings entre aspas simples no bloco de script). */
async function expectedTexts() {
  const source = await readFile(DESIGN_REF, "utf8");
  const script = source.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/);
  if (!script) {
    throw new Error(`Bloco de dados não encontrado em ${DESIGN_REF}`);
  }

  // Pareia as aspas da esquerda para a direita e só depois filtra por tamanho,
  // para não casar o trecho de código que fica entre duas strings.
  const texts = [...script[1].matchAll(/'([^'\n]*)'/g)]
    .map((match) => match[1])
    .filter((text) => text.trim().length >= 4);

  // 7 bullets + 2 projetos (3 campos) + 5 grupos de skills (2 campos) = 23.
  if (texts.length < 23) {
    throw new Error(
      `Esperava ao menos 23 textos no design de referência, extraí ${texts.length}. ` +
        "O formato de design-ref/Portfolio Kauai.dc.html mudou?",
    );
  }

  return texts;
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
const expected = await expectedTexts();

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

// Contatos preservados.
for (const link of [
  "mailto:kauaioliveira@outlook.com",
  "tel:+5551982754022",
  "https://github.com/Kauaioliveira",
  "https://linkedin.com/in/kauaioliveira",
]) {
  if (!html.includes(link)) {
    failures.push(`link ausente: ${link}`);
  }
}

// Nenhuma foto/avatar de pessoa deve voltar ao HTML.
if (/<img\b/i.test(html)) {
  failures.push("o HTML contém <img>; o design aprovado não tem imagem de pessoa");
}

console.log(`Fonte verificada: ${source}`);
console.log(`Textos do design conferidos: ${expected.length}`);
console.log(`Numeração dos bullets: ${numbers.join(", ") || "(nenhuma)"}`);

if (failures.length > 0) {
  console.error(`\nFALHOU (${failures.length}):`);
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log("\nOK: conteúdo, numeração e links presentes no HTML do servidor.");
