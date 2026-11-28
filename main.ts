// DealHound — make.fun entry runner (Node 22, standard library only).
// Copies app/ and screenshots/ to the output directory, then writes the
// dossier the scorer checks byte-for-byte, using the kit's vendored library.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const ROOT = new URL(".", import.meta.url).pathname;
const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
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
