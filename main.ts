// DealProof hand-in program (Node 22, standard library only).
//
// The entry itself is the static site in app/ beside this file: plain files
// a browser opens at app/index.html, its deals held in its own data file,
// nothing fetched at runtime. This program's one job is the hand-in: copy
// app/ and screenshots/ into the output directory and write dossier.json
// there with the vendored make.fun library, byte for byte what the scorer
// builds from the same files.
//
// The grader runs it as:  node /bot/main.ts
// Outside the grader:     mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// MAKEFUN_OUTPUT_DIR stands in for /output.

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });

// The competition caps each screenshot at 256 KiB. Fail loudly here
// rather than discovering it in the grade: a screenshot over the cap
// has to be re-shot or re-encoded before the entry is handed in.
const localShots = join(here, "screenshots");
if (existsSync(localShots)) {
  for (const name of readdirSync(localShots)) {
    const size = statSync(join(localShots, name)).size;
    if (size > 262_144) {
      throw new Error(
        `screenshot ${name} is ${size} bytes, over the 262144 byte cap`,
      );
    }
  }
}

const shotsDir = join(out, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(localShots)) {
  cpSync(localShots, shotsDir, { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, "dossier.json"), dossier);

const shotCount = readdirSync(shotsDir).filter((name) =>
  /\.(png|jpe?g)$/i.test(name),
).length;
console.log(
  `DealProof handed in: app/ copied, ${shotCount} screenshots, ` +
    `dossier.json ${statSync(join(out, "dossier.json")).size} bytes -> ${out}`,
);
