import { dough } from "../../ts/src";
import { MDPlugin } from "../../ts/src/plugins/md";

const banhmi = dough({
  name: "banhmi",
  version: "0.2.0",
  keys: ["banhmi", "banhmi_why", "banhmi_concept", "getting_started"],
});

const b = banhmi.bake({
  key: "banhmi",
  ubiquitous: "🍞 bánh mì",
  description: '"bánh mì" is a Vietnamese word that means bread.',
  declaration: {
    Feature: ["- Write your context as code.", "- Query your context"].join(
      "\n",
    ),
  },
});

const why = banhmi.bake({
  key: "banhmi_why",
  ubiquitous: "Why",
  description: "The reason behind 🍞 bánh mì.",
  declaration: {
    Origin: [
      "We were building [Walker](https://github.com/lekhoinguyen06/walker) when we realized there are still a lot of short-comes in context management.",
      "- Query. How do we retrieve all the information needed so that walk inference runs once?",
      "- Modulization. How to reuse context across different projects?",
    ].join("\n"),
  },
});

const getting_started = banhmi.bake({
  key: "getting_started",
  ubiquitous: "Getting Started",
  description: "Prepare the dough, bake it, eat it.",
  declaration: {
    Installation: ["```npm", "npm i -D banhmi@latest", "```"].join("\n"),
  },
});

banhmi.eat({
  outDir: new URL("./generated/", import.meta.url).pathname,
  plugins: [
    MDPlugin({
      outDir: new URL("../content/docs/", import.meta.url).pathname,
    }),
  ],
});
