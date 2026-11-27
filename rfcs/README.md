# Beez RFCs

An RFC ("request for comments") is a short proposal for a change to the Beez language: new syntax, new semantics, or a new built-in.

## Process

1. Copy `0000-template.md` to `0000-my-idea.md`.
2. Fill it in. Focus on the beginner: show code a learner would write, and the error they would see when they get it wrong.
3. Open a pull request. Discussion happens on the pull request.
4. When accepted, the RFC gets a number and is merged. Implementation can start.

Bug fixes, better error messages and translations do not need an RFC.

## Versions

Beez uses semantic versioning. Before 1.0, minor versions (0.2, 0.3) may change the language. Every breaking change needs an RFC and a clear message for code that uses the old form.

## Accepted

- [0001 UI tags](0001-ui-tags.md) (design accepted; implementation planned for phase 4)
