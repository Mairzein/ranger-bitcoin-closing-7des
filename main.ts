// Bitcoin Closing Price on 7 December — Entry 1 (RANGER.CO / Budi, Divisi Code)
// Panggilan E1 Ain/Welly verbatim: $46.800 + satu kalimat reasoning konkret.
// Tugas resmi: satu teks pendek berisi TEPAT 2 hal — satu harga eksak USD untuk
// daily close Binance BTC/USDT 7 Des, dan satu kalimat reasoning (level/katalis/
// flow/pattern). Program menulis teks itu ke /output/entry.txt (BUKAN stdout).
// Gate make.fun (RULES.txt kit segar, bundle 8c5901e1...): /output/entry.txt
// UTF-8, 1-240 karakter. Teks E1 terhitung 234 karakter — VALID (sisa 6).
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Teks Entry 1 — harga $46.800 + satu kalimat; jangan diubah tanpa kunci ulang Ain/Lili. */
const ENTRY_LINE =
  "$46.800\n" +
  "Short squeeze Minggu (+15,9% dari low $40.833, $174 jt short terlikuidasi) mendorong harga ke resistance $46.900, tetapi expiry Deribit 08:00 UTC dan odds Polymarket di bawah $50K 86,4% menahan close tepat di bawah resistance.";

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis teks entry persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);
