import type { Eat } from "./type";

export function eat({ bread, plugins }: Eat): void {
  for (const plugin of plugins ?? []) {
    plugin(bread);
  }
}
