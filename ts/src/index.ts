import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loader } from "./loader";

type Dough<D extends string> = {
  name: string;
  version: string;
  keys: readonly D[];
};

type Tray = Bread<string>[];

export type Eat = {
  srcDir?: string;
  outDir?: string;
  ext?: string;
  plugins?: [(tray: Tray) => void];
};

type Bread<D extends string> = {
  domain: D;
  ubiquitous: string;
  description: string;
  content?: Record<string, any>;
  clause?: Record<string, string>;
  note?: Record<string, string>;
};

type Lock = {
  name: string;
  version: string;
  tray: Tray;
};

type Schema<S> = {
  [K in keyof S]-?: string;
};

export function dough<const D extends string>({ name, version }: Dough<D>) {
  const tray: Tray = [];
  const lock: Lock = {
    name,
    version,
    tray,
  };
  return {
    bake: <const B extends Bread<D>>(bread: B) => {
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

export const schema =
  <T>() =>
  <const S extends Schema<T>>(schema: S) =>
    schema;
