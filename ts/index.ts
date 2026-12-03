type SchemaFields<S> = {
  [K in keyof S]-?: string;
};

export function sideEffects() {
  return {
    NOTE: <const N extends string>(NOTE: N) => NOTE,
    CLAUSE: <const C extends string>(CLAUSE: C) => CLAUSE,
  };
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
                ...sideEffects(),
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
                    ...sideEffects(),
                  }),
              };
            },
          };
        },
      };
    },
  };
}
