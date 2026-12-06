// AI

import { watch } from "node:fs";
import path from "node:path";

const docsDir = path.resolve(import.meta.dir, "..");
const generator = path.join(docsDir, "banhmi/banhmi.ts");

async function generate() {
  const proc = Bun.spawn(["bun", "run", generator], {
    cwd: docsDir,
    stdout: "inherit",
    stderr: "inherit",
  });

  const exitCode = await proc.exited;
  if (exitCode !== 0) {
    console.error(`Banhmi generation failed with exit code ${exitCode}`);
  }
}

await generate();

let timer: ReturnType<typeof setTimeout> | undefined;

watch(generator, () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    void generate();
  }, 100);
});

const astro = Bun.spawn(["bun", "x", "astro", "dev"], {
  cwd: docsDir,
  stdout: "inherit",
  stderr: "inherit",
});

process.on("SIGINT", () => {
  astro.kill("SIGINT");
  process.exit();
});

process.on("SIGTERM", () => {
  astro.kill("SIGTERM");
  process.exit();
});

await astro.exited;
