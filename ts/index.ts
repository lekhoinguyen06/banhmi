type SchemaFields<S> = {
  [K in keyof S]-?: string;
};

type SideEffect<D extends string, V extends string> =
  | {
      _tag: "NOTE";
      value: string;
    }
  | {
      _tag: "CLAUSE";
      value: string;
    }
  | {
      _tag: "FROM";
      value: D | V;
    }
  | {
      _tag: "SOURCE";
      value: {
        type: "URL" | "FILE";
        value: string;
      };
    };

type SideEffectChain<
  D extends string,
  V extends string,
  E extends readonly SideEffect<D, V>[],
> = {
  _effects: E;
  NOTE: <const N extends string>(
    NOTE: N,
  ) => SideEffectChain<D, V, [...E, { _tag: "NOTE"; value: N }]>;
  CLAUSE: <const C extends string>(
    CLAUSE: C,
  ) => SideEffectChain<D, V, [...E, { _tag: "CLAUSE"; value: C }]>;
  FROM: (
    CLAUSE: D | V,
  ) => SideEffectChain<D, V, [...E, { _tag: "FROM"; value: D | V }]>;
  SOURCE: <const S extends string>(SOURCE: {
    type: "URL" | "FILE";
    value: S;
  }) => SideEffectChain<
    D,
    V,
    [...E, { _tag: "SOURCE"; value: { type: "URL" | "FILE"; value: S } }]
  >;
};

export function sideEffects<
  D extends string,
  V extends string,
  E extends readonly SideEffect<D, V>[] = [],
>(effects: E = [] as unknown as E): SideEffectChain<D, V, E> {
  return {
    _effects: effects,
    NOTE: (value) =>
      sideEffects([...effects, { _tag: "NOTE", value }] as [
        ...E,
        { _tag: "NOTE"; value: typeof value },
      ]),
    CLAUSE: (value) =>
      sideEffects([...effects, { _tag: "CLAUSE", value }] as [
        ...E,
        { _tag: "CLAUSE"; value: typeof value },
      ]),
    FROM: (value) =>
      sideEffects([...effects, { _tag: "FROM", value }] as [
        ...E,
        { _tag: "FROM"; value: typeof value },
      ]),
    SOURCE: (value) =>
      sideEffects([...effects, { _tag: "SOURCE", value }] as [
        ...E,
        { _tag: "SOURCE"; value: typeof value },
      ]),
  } as SideEffectChain<D, V, E>;
}

export function bake<D extends string, V extends string>(_config: {
  domains: readonly D[];
  views: readonly V[];
}) {
  return {
    DOMAIN: (domain: D) => {
      return {
        UBIQUITOUS: <const U extends string>(_ubiquitous: U) => {
          return {
            DESCRIPTION: <const DE extends string>(_description: DE) => {
              return {
                KEY: domain,
                UBIQUITOUS: _ubiquitous,
                DESCRIPTION: _description,
                ...sideEffects<D, V>(),
                REF: <const U extends string>(_ref: {
                  KEY: string;
                  UBIQUITOUS: U;
                  DESCRIPTION: string;
                }) => _ref.UBIQUITOUS,
                SCHEMA:
                  <T extends object>() =>
                  <const S extends SchemaFields<T>>(
                    schema: S & Record<Exclude<keyof S, keyof T>, never>,
                  ) => ({
                    KEY: domain,
                    UBIQUITOUS: _ubiquitous,
                    DESCRIPTION: _description,
                    SCHEMA: schema,
                    ...sideEffects<D, V>(),
                  }),
              };
            },
          };
        },
      };
    },
    VIEW: (view: V) => {
      return {
        KEY: view,
        ...sideEffects<D, V>(),
      };
    },
  };
}
