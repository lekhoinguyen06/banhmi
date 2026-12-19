import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loader } from "./loader";
import type { Bread, Dough, Flour, Lock, Tray } from "./type";

export function prepare<const D extends string>({
  name,
  version,
}: Flour<D>): {
  mix: <const B extends Bread<D>>(
    bread: B & Record<Exclude<keyof B, keyof Bread<D>>, never>,
  ) => B;
  bake: (options: Dough) => Promise<void>;
  ref: <const B extends Bread<D>>(bread: B) => B;
} {
  const tray: Tray = [];
  const lock: Lock = {
    name,
    version,
    tray,
  };
  return {
    mix: <const B extends Bread<D>>(
      bread: B & Record<Exclude<keyof B, keyof Bread<D>>, never>,
    ) => {
      tray.push(bread);
      return bread;
    },
    bake: async ({
      srcDir = "./",
      outDir = "./generated",
      ext = ".mi.ts",
      plugins,
    }: Dough) => {
      await loader({
        srcDir,
        ext,
      });

      for (const plugin of plugins ?? []) {
        for (const bread of lock.tray) {
          plugin(bread);
        }
      }

      const lockFilePath = path.resolve(outDir, "banhmi.lock.json");
      mkdirSync(outDir, { recursive: true });
      writeFileSync(lockFilePath, JSON.stringify(lock, null, 2));
    },
    ref: <const B extends Bread<D>>(bread: B) => bread,
  };
}
