import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Tray } from "../type";

type MDPluginProps = {
  frontMatter?: {
    key: boolean;
    custom?: Record<string, any>;
  };
  title?: string;
  outDir: string;
  fileName?: string;
};

export function MDPlugin({
  frontMatter,
  outDir,
  fileName,
  title,
}: MDPluginProps) {
  return (tray: Tray) => {
    for (const bread of tray) {
      const output: string[] = [
        (frontMatter?.key
          ? [
              "---",
              `title: ${JSON.stringify(bread.ubiquitous)}`,
              `description: ${JSON.stringify(bread.description)}`,
              "---",
            ]
          : frontMatter?.custom
            ? [
                "---",
                ...Object.entries(frontMatter.custom).map(
                  ([key, value]) => `${key}: ${value}`,
                ),
                "---",
              ]
            : []
        ).join("\n"),
        ...(title ? [`# ${title}`] : []),
        bread.description,
        Object.entries(bread.declaration ?? {})
          .map(([key, value]) => ` ### ${key}\n\n${value} `)
          .join("\n\n"),
        Object.entries(bread.clause ?? {})
          .map(([key, value]) => ` ### ${key}\n\n${value} `)
          .join("\n\n"),
      ];
      const filePath = path.resolve(outDir, `${fileName ?? bread.key}.mdx`);
      mkdirSync(outDir, { recursive: true });
      writeFileSync(filePath, output.join("\n\n"));
    }
  };
}
