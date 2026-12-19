import type { Eat } from "./type";

export function eat({ tray, plugins }: Eat): void {
  for (const plugin of plugins ?? []) {
    plugin(tray);
  }
}
