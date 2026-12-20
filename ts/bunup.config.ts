import { defineConfig } from "bunup";

const config: ReturnType<typeof defineConfig> = defineConfig({
  entry: ["./src/index.ts", "./src/helpers/index.ts", "./src/plugins/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
});

export default config;
