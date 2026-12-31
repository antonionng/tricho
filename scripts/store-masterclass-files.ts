/**
 * Stores masterclass PDFs as private files for the members' Resources page.
 *
 *   ENV_FILE=.env npx tsx scripts/store-masterclass-files.ts <slug>=<path.pdf> [...]          # dry run
 *   ENV_FILE=.env npx tsx scripts/store-masterclass-files.ts <slug>=<path.pdf> [...] --write
 *
 * Slugs are in src/content/masterclass-files.ts. Storing a slug again replaces its PDF.
 */
import { readFileSync } from "node:fs";
import { config } from "dotenv";
config({ path: process.env.ENV_FILE ?? ".env.local", override: true });

async function main() {
  const { prisma } = await import("../src/lib/prisma");
  const { PDFDocument } = await import("pdf-lib");
  const { masterclassFileBySlug } = await import("../src/content/masterclass-files");
  const write = process.argv.includes("--write");
  console.log(`Database: ${new URL(process.env.DATABASE_URL!).host}${write ? "" : " (dry run)"}`);

  for (const arg of process.argv.slice(2).filter((a) => a !== "--write")) {
    const at = arg.indexOf("=");
    const file = masterclassFileBySlug(arg.slice(0, at));
    if (!file) throw new Error(`Unknown slug in "${arg}"`);
    const bytes = readFileSync(arg.slice(at + 1));
    const pages = (await PDFDocument.load(bytes)).getPageCount();
    if (pages !== file.pages) throw new Error(`${file.slug}: expected ${file.pages} pages, found ${pages}`);
    console.log(`${file.slug}: ${pages} pages, ${Math.round(bytes.length / 1024)} KB`);
    if (!write) continue;
    const data = {
      kind: "document",
      driver: "db",
      bucket: "private-documents",
      path: `document/masterclass/${file.slug}.pdf`,
      contentType: "application/pdf",
      size: bytes.length,
      name: `${file.filename}.pdf`,
      isPublic: false,
      data: new Uint8Array(bytes),
    };
    await prisma.storedFile.upsert({ where: { id: file.fileId }, create: { id: file.fileId, ...data }, update: data });
  }
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
