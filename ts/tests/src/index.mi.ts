import { context } from "../lockfile.test";

context.bake({
  domain: "domain_sub-domain",
  ubiquitous: "Sub Domain",
  description: "My sub domain",
  content: {
    second: "Second content",
  },
  clause: {
    rule: "This is a rule",
  },
  note: {
    second: "This is the second note",
  },
});
