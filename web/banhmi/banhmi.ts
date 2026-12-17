import { dough } from "../../ts/src";
import { MDPlugin } from "../../ts/src/plugins/md";

const banhmi = dough({
  name: "banhmi",
  version: "0.2.0",
  keys: [
    "banhmi",
    "banhmi_why",
    "banhmi_concept",
    "banhmi_concept_domain",
    "banhmi_concept_view",
  ],
});

const b = banhmi.bake({
  domain: "banhmi",
  ubiquitous: "🍞 bánh mì",
  description: '"bánh mì" is a Vietnamese word that means "bread".',
  declaration: {
    Why: [
      "We were building [Walker](https://github.com/lekhoinguyen06/walker) when we realized there are still a lot of short-comes in context management.",
      "- Query",
      "  - How do we get all the information needed in 1-shot so that inference runs once?",
      "  - How does Walker builders orchestrate their context? For instance, larger models can have larger context, how do we orchestrate what matters, or what relavants?",
      "- Type safety",
    ].join("\n"),
    Feature: ["Write your context as code."].join("\n"),
  },
});

banhmi.eat({
  outDir: new URL("./generated/", import.meta.url).pathname,
  plugins: [
    MDPlugin({
      outDir: new URL("../content/docs/banhmi/", import.meta.url).pathname,
    }),
  ],
});
