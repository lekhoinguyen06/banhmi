import { describe, expect, test } from "bun:test";
import { prepare } from "../../src";
import path from "node:path";
import { readFileSync } from "node:fs";

const OUTDIR = import.meta.dir + "/generated";

function getLock() {
  const lockFilePath = path.join(OUTDIR, "banhmi.lock.json");
  return JSON.parse(readFileSync(lockFilePath, "utf-8"));
}

describe("bake", () => {
  test("should generate /generated/banhmi.lock.json with the correct structure", async () => {
    const context = prepare({
      name: "project",
      version: "1.0.0",
      keys: ["domain", "domain_sub-domain"],
    });
    await context.bake({
      outDir: OUTDIR,
    });

    expect(getLock()).toMatchSnapshot();
  });
});
