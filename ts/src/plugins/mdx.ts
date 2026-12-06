import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Tray } from "../type";

type MDXPluginProps = {
  outDir: string;
};

export function MDXPlugin({ outDir }: MDXPluginProps) {
  return (tray: Tray) => {
    for (const bread of tray) {
      const output: string[] = [
        "---",
        `title: ${JSON.stringify(bread.domain)}`,
        `description: ${JSON.stringify(bread.description)}`,
        "---",
        `# ${bread.ubiquitous}`,
        bread.description,
        Object.entries(bread.content ?? {})
          .map(([key, value]) => ` ### ${key}\n\n${value} `)
          .join("\n\n"),
        Object.entries(bread.clause ?? {})
          .map(([key, value]) => ` ### ${key}\n\n${value} `)
          .join("\n\n"),
        Object.entries(bread.note ?? {})
          .map(([key, value]) => ` ### ${key}\n\n${value} `)
          .join("\n\n"),
      ];
      const filePath = path.resolve(outDir, `${bread.domain}.mdx`);
      mkdirSync(outDir, { recursive: true });
      writeFileSync(filePath, output.join("\n\n"));
    }
  };
}
