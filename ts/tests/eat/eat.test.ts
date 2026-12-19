import path from "node:path";
import { readFileSync } from "node:fs";
import { describe, expect, test } from "bun:test";
import { prepare } from "../../src";
import { eat } from "../../src/eat";
import { MDPlugin } from "../../src/plugins";

const OUTDIR = import.meta.dir + "/generated";

function getMarkdown() {
  const slicePath = path.join(OUTDIR, "domain.mdx");
  return readFileSync(slicePath, "utf-8");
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
      plugins: [
        MDPlugin({
          outDir: OUTDIR,
          frontMatter: {
            key: true,
          },
        }),
      ],
    });

    expect(getMarkdown()).toMatchSnapshot();
  });
});
