import { describe, expect, test } from "bun:test";
import { dough } from "../src";
import path from "node:path";
import { readFileSync } from "node:fs";

const OUTDIR = import.meta.dir + "/generated";

function getLock() {
  const lockFilePath = path.join(OUTDIR, "banhmi.lock.json");
  return JSON.parse(readFileSync(lockFilePath, "utf-8"));
}

export const context = dough({
  name: "project",
  version: "1.0.0",
  keys: ["domain", "domain_sub-domain"],
});

describe("lockfile", () => {
  test("should generate /generated/banhmi.lock.json with the correct structure", () => {
    context.eat({
      outDir: OUTDIR,
    });

    expect(getLock()).toEqual({
      name: "project",
      version: "1.0.0",
      tray: [],
    });
  });

  test("should bake 2 domain in the correct order and structure", () => {
    context.bake({
      domain: "domain",
      ubiquitous: "Domain",
      description: "My domain",
      content: {
        first: "First content",
      },
      clause: {
        condition: "This is a condition",
      },
      note: {
        first: "This is the first note",
      },
    });

    context.eat({
      outDir: import.meta.dir + "/generated",
    });

    expect(getLock()).toEqual({
      name: "project",
      version: "1.0.0",
      tray: [
        {
          domain: "domain",
          ubiquitous: "Domain",
          description: "My domain",
          content: {
            first: "First content",
          },
          clause: {
            condition: "This is a condition",
          },
          note: {
            first: "This is the first note",
          },
        },
      ],
    });
  });
});
