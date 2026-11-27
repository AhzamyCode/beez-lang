---
title: Language changes (RFCs)
description: How changes to the Beez language are proposed and decided.
sidebar:
  order: 2
---

An **RFC** ("request for comments") is a short written proposal for a change to the language: new syntax, a change in behavior, or a new built-in function.

## When do I need an RFC?

| Change | RFC needed? |
| --- | --- |
| New syntax or keyword | Yes |
| A change in how existing code behaves | Yes |
| A new built-in function | Yes |
| Bug fix | No |
| Better error message or new translation | No |
| Docs, examples, playground | No |

## The process

1. Copy `rfcs/0000-template.md` to `rfcs/0000-my-idea.md`.
2. Write it. **Start with beginner code**: what would a learner write? What error would they see when they get it wrong?
3. Open a pull request. Discussion happens there.
4. When it's accepted, it gets a number and is merged. Then it can be built.

## Versions

Beez uses semantic versioning. Before version 1.0, a minor version (0.2, 0.3) may change the language. Every breaking change needs an RFC, and code using the old form must get a clear error message that explains the new form.

## Accepted RFCs

- **RFC 0001: UI tags.** Rules for `<div>`-style tags in `beez/ui`, decided early so the core syntax never has to change when tags arrive. A statement that starts with `<name` is reserved for tags, and is already an error ([E036](/docs/reference/errors/e036/)) in v0.1.

## Open questions

These are being discussed. Ideas are welcome:

- Dynamic types forever, or optional type inference after 1.0?
- How should `fetch` and other async operations work without a confusing `await`?
- Should `==` compare lists and objects by their contents?
- Will `beez/web` be built on Express or Hono? Will `beez/ui` be built on Preact or Solid?
