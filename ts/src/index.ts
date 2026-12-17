import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loader } from "./loader";
import type { Bread, Dough, Eat, Lock, Tray } from "./type";

export function dough<const D extends string>({
  name,
  version,
}: Dough<D>): {
  bake: <const B extends Bread<D>>(
    bread: B & Record<Exclude<keyof B, keyof Bread<D>>, never>,
  ) => B;
  eat: (options: Eat) => Promise<void>;
  ref: <const B extends Bread<D>>(bread: B) => B;
} {
  const tray: Tray = [];
  const lock: Lock = {
    name,
    version,
    tray,
  };
  return {
    bake: <const B extends Bread<D>>(
      bread: B & Record<Exclude<keyof B, keyof Bread<D>>, never>,
    ) => {
      tray.push(bread);
      return bread;
    },
    eat: async ({
      srcDir = "./",
      outDir = "./generated",
      ext = ".mi.ts",
      plugins,
    }: Eat) => {
      await loader({
        srcDir,
        ext,
      });

      for (const plugin of plugins ?? []) {
        plugin(tray);
      }

      const lockFilePath = path.resolve(outDir, "banhmi.lock.json");
      mkdirSync(outDir, { recursive: true });
      writeFileSync(lockFilePath, JSON.stringify(lock, null, 2));
    },
    ref: <const B extends Bread<D>>(bread: B) => bread,
  };
}
