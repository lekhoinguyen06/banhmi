import type { Eat } from "./type";
import { mkdirSync, writeFileSync } from "node:fs";

export async function eat({ tray, outPath, plugins }: Eat): Promise<void> {
  for (const plugin of plugins ?? []) {
    plugin(tray);
  }

  mkdirSync(outPath, { recursive: true });
  writeFileSync(outPath, JSON.stringify(tray, null, 2));
}
