export type Flour<D extends string> = {
  name: string;
  version: string;
  keys: readonly D[];
};

type Plugin = (bread: Bread<string>) => void;

export type Dough = {
  srcDir?: string;
  outDir?: string;
  ext?: string;
  plugins?: Plugin[];
};

export type Bread<D extends string> = {
  key: D;
  ubiquitous: string;
  description: string;
  declaration?: Record<string, any>;
  clause?: Record<string, string>;
};

export type Tray = Bread<string>[];

export type Lock = {
  name: string;
  version: string;
  tray: Tray;
};

export type Eat = {
  bread: Bread<string>;
  plugins?: Plugin[];
};
