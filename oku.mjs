import { readFileSync } from "node:fs";
const [model, ...ids] = process.argv.slice(2);
for (const id of ids) {
  const k = JSON.parse(readFileSync(new URL(`./sonuclar/${model}/${id}-r1.json`, import.meta.url), "utf8"));
  console.log(`\n#### ${id} (${k.duvar_suresi_sn.toFixed(1)} sn, ${k.yanit.trim().split(/\s+/).length} kelime)\n${k.yanit}`);
}
