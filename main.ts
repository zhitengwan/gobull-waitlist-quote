import { copyFileSync, mkdirSync } from "node:fs";
// GoBull waitlist quote submission (round 3, post with image and @GoBull_AI)
const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
mkdirSync(out, { recursive: true });
copyFileSync(new URL("./POST.json", import.meta.url), `${out}/POST.json`);
console.log(`copied POST.json to ${out}/POST.json`);
