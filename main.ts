import { readFileSync } from "node:fs";
const buf = readFileSync(process.argv[2]);
const dec = new TextDecoder("utf-8", { fatal: true });
const out = [];
let start = 0;
for (let i = 0; i <= buf.length; i++) {
  if (i === buf.length || buf[i] === 0x0a) {
    const line = buf.subarray(start, i);
    start = i + 1;
    if (!line.length) continue;
    let v;
    try { v = JSON.parse(dec.decode(line)); } catch { continue; }
    if (v !== null && typeof v === "object" && !Array.isArray(v)) out.push(line, Buffer.from("\n"));
  }
}
process.stdout.write(Buffer.concat(out));
