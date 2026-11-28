// DealHound — make.fun entry runner (Node 22, standard library only).
// Copies app/ and screenshots/ to the output directory, then writes the
// dossier the scorer checks byte-for-byte, using the kit's vendored library.
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const ROOT = new URL(".", import.meta.url).pathname;
const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Clear only the output directory's contents, never the directory itself:
// the grader mounts MAKEFUN_OUTPUT_DIR as a volume, and removing a mount
// point throws. mkdir first so OUT exists even on a fresh run.
mkdirSync(OUT, { recursive: true });
for (const entry of readdirSync(OUT)) {
  rmSync(join(OUT, entry), { recursive: true, force: true });
}
cpSync(join(ROOT, "app"), join(OUT, "app"), { recursive: true });
cpSync(join(ROOT, "screenshots"), join(OUT, "screenshots"), { recursive: true });
writeFileSync(
  join(OUT, "dossier.json"),
  buildDossier(OUT, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
