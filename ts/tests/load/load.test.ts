import path from "node:path";
import { readFileSync } from "node:fs";
import { describe, expect, test } from "bun:test";
import { context } from "./src/banhmi";

const OUTDIR = import.meta.dir + "/generated";

function getLock() {
  const lockFilePath = path.join(OUTDIR, "banhmi.lock.json");
  return JSON.parse(readFileSync(lockFilePath, "utf-8"));
}

describe("load", () => {
  test("should load from src/index.mi.ts", async () => {
    await context.bake({
      outDir: OUTDIR,
    });

    expect(getLock()).toMatchSnapshot();
  });
});
