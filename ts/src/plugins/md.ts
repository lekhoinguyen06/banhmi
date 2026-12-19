import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Bread } from "../type";

type MDPluginProps = {
  frontMatter?: {
    key: boolean;
    custom?: Record<string, any>;
  };
  title?: string;
  outDir: string;
  fileName?: string;
  ext?: "md" | "mdx";
};

export function MDPlugin({
  frontMatter,
  outDir,
  fileName,
  title,
  ext = "md",
}: MDPluginProps): (bread: Bread<string>) => void {
  return (bread: Bread<string>): void => {
    const frontMatterOutput = frontMatter?.key
      ? [
          "---",
          `title: ${JSON.stringify(bread.ubiquitous)}`,
          `description: ${JSON.stringify(bread.description)}`,
          "---",
        ].join("\n")
      : frontMatter?.custom
        ? [
            "---",
            ...Object.entries(frontMatter.custom).map(
              ([key, value]) => `${key}: ${value}`,
            ),
            "---",
          ].join("\n")
        : undefined;

    const output: string[] = [
      frontMatterOutput,
      ...(title ? [`# ${title}`] : []),
      bread.description,
      Object.entries(bread.declaration ?? {})
        .map(([key, value]) => ` ### ${key}\n\n${value} `)
        .join("\n\n"),
      Object.entries(bread.clause ?? {})
        .map(([key, value]) => ` ### ${key}\n\n${value} `)
        .join("\n\n"),
    ].filter((section) => section !== undefined);

    const filePath = path.resolve(outDir, `${fileName ?? bread.key}.${ext}`);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(filePath, output.join("\n\n"));
  };
}
