import { prepare } from "../../../src";

export const context: ReturnType<typeof prepare> = prepare({
  name: "project",
  version: "1.0.0",
  keys: ["domain", "domain-first", "domain-first-second"],
});
