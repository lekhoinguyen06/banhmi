import path from "node:path";
import { readFileSync } from "node:fs";
import { describe, expect, test } from "bun:test";
import { prepare } from "../../src";
import { eat } from "../../src/eat";

const OUTDIR = import.meta.dir + "/generated";

function getSlice() {
  const slicePath = path.join(OUTDIR, "my-slice.json");
  return JSON.parse(readFileSync(slicePath, "utf-8"));
}

describe("eat", () => {
  test("should ", async () => {
    const context = prepare({
      name: "project",
      version: "1.0.0",
      keys: ["domain", "domain_sub-domain"],
    });

    const slice = context.mix({
      key: "domain",
      ubiquitous: "Domain",
      description: "The domain of the project",
      declaration: {
        first: "First, this is first.",
      },
      clause: {
        rule: "This is a rule",
      },
    });

    eat({
      tray: [slice],
      outPath: path.join(OUTDIR, "my-slice.json"),
    });

    expect(getSlice()).toMatchSnapshot();
  });
});
