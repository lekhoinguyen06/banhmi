type Schema<S> = {
  [K in keyof S]-?: string;
};

export const schema: <T>() => <const S extends Schema<T>>(schema: S) => S =
  <T>() =>
  <const S extends Schema<T>>(schema: S) =>
    schema;
