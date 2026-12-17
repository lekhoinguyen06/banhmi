import { describe, expect, test } from "bun:test";
import { dough } from "../../src";
import path from "node:path";
import { readFileSync } from "node:fs";

const OUTDIR = import.meta.dir + "/generated";

function getLock() {
  const lockFilePath = path.join(OUTDIR, "banhmi.lock.json");
  return JSON.parse(readFileSync(lockFilePath, "utf-8"));
}

describe("lockfile", () => {
  test("should generate /generated/banhmi.lock.json with the correct structure", async () => {
    const context = dough({
      name: "project",
      version: "1.0.0",
      keys: ["domain", "domain_sub-domain"],
    });
    await context.eat({
      outDir: OUTDIR,
    });

    expect(getLock()).toMatchSnapshot();
  });
});
