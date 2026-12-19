import type { Eat } from "./type";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export function eat({ tray, outPath, plugins }: Eat): void {
  for (const plugin of plugins ?? []) {
    plugin(tray);
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify(tray, null, 2));
}
