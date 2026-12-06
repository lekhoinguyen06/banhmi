export type Dough<D extends string> = {
  name: string;
  version: string;
  keys: readonly D[];
};

export type Tray = Bread<string>[];

export type Eat = {
  srcDir?: string;
  outDir?: string;
  ext?: string;
  plugins?: [(tray: Tray) => void];
};

export type Bread<D extends string> = {
  domain: D;
  ubiquitous: string;
  description: string;
  content?: Record<string, any>;
  clause?: Record<string, string>;
  note?: Record<string, string>;
  meta?: Record<string, string>;
};

export type Lock = {
  name: string;
  version: string;
  tray: Tray;
};
