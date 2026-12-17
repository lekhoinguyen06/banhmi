import { defineConfig } from "bunup";

export default defineConfig({
  entry: ["./src/index.ts", "./src/helpers/index.ts", "./src/plugins/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
});
