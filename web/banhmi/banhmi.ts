import { prepare, eat } from "../../ts/src";
import { MDPlugin } from "../../ts/src/plugins/md";

const banhmi = prepare({
  name: "banhmi",
  version: "0.2.0",
  keys: ["banhmi", "banhmi_why", "banhmi_concept", "getting_started"],
});

const b = banhmi.mix({
  key: "banhmi",
  ubiquitous: "🍞 bánh mì",
  description: '"bánh mì" is a Vietnamese word that means bread.',
  declaration: {
    Feature: ["- Write your context as code.", "- Query your context"].join(
      "\n",
    ),
  },
});

eat({
  tray: [b],
  plugins: [
    MDPlugin({
      outDir: new URL("../../", import.meta.url).pathname,
      frontMatter: {
        key: false,
      },
      title: "🍞 bánh mì",
      fileName: "README",
      ext: "md",
    }),
  ],
});

const why = banhmi.mix({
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

const getting_started = banhmi.mix({
  key: "getting_started",
  ubiquitous: "Getting Started",
  description: "Prepare the flour, mix the dough, bake it, eat it.",
  declaration: {
    Installation: ["```npm", "npm i -D banhmi@latest", "```"].join("\n"),
  },
});

banhmi.bake({
  outDir: new URL("./generated/", import.meta.url).pathname,
  plugins: [
    MDPlugin({
      outDir: new URL("../content/docs/", import.meta.url).pathname,
      frontMatter: {
        key: true,
      },
    }),
  ],
});
