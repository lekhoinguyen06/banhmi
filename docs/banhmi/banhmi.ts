import { dough } from "../../ts";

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
  description:
    '"bánh mì" is a Vietnamese word that means "bread". Write your context as code.',
});

banhmi.eat({
  outDir: import.meta.dir + "/generated",
});
