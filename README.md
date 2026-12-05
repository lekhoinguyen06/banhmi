# 🍞 bánh mì

"bánh mì" is a Vietnamese word that means "bread".

## Why

We were building [Walker](https://github.com/lekhoinguyen06/walker) when we realized there are still a lot of short-comes in context management.

For Walker, we need:

- Query. How do we get all the information needed in 1-shot so that inference runs once?
- Orchestartion. How does Walker builders orchestrate their context? For instance, larger models can have larger context, how do we orchestrate what matters, or what relavants?
- Reusability. How to share context packages?
- Type safe. When we share context packages, how to refer to the right context units with type safety?

## Roadmap

The idea is generally similar to OpenAPI Specification. This is the future we are looking towards:

- Source of truth
  - CaC (Context as Code)
  - Editor
  - Bánh Mì-Compatible context source
- Generators
  - Languages
  - Markdowns
- Package manager
  - Add
  - Remove
  - Install
- CLI
  - Init
  - Sync
  - Live
- Standard library (at Bánh Mì wiki): to conver the most standard context units in many fields.
- Bánh Mì language

So far, we have only implement CaC with generator plugins for Typescript and Markdown.
