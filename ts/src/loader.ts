import { readdirSync } from "node:fs";
import path from "node:path";
import type { Dough } from "./type";

function findFiles({ dir, ext }: { dir: string; ext: string }) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(
    (entry): string[] => {
      const entryPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        return findFiles({ dir: entryPath, ext });
      }

      return entry.isFile() && entry.name.endsWith(ext) ? [entryPath] : [];
    },
  );
}

export async function loader({
  srcDir = "./",
  ext = ".mi.ts",
}: Pick<Dough, "srcDir" | "ext">): Promise<void> {
  const files = findFiles({ dir: srcDir, ext });

  for (const file of files.filter((f) => f.endsWith(ext))) {
    const entryPath = path.resolve(srcDir, file);
    await import(entryPath);
    console.log(`Loaded: ${entryPath}`);
  }
}
