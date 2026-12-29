import { copyFileSync, mkdirSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
mkdirSync(out, { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), `${out}/POSTS.json`);
console.log(`copied POSTS.json to ${out}/POSTS.json`);
