---
title: Roadmap
description: What is done, what is next, and what comes later.
sidebar:
  order: 3
---

Beez is built in phases. A phase starts when the previous one meets its "done when" criteria. There are no target dates.

## Phase 1: the core language (done)

- [x] Core language: variables, numbers, strings, booleans, `none`, operators, `if`, `for`, `while`, functions, lists, objects, `print`
- [x] Compiler: lexer, parser, checker and JavaScript code generator with source maps
- [x] Error messages with location, `^^^` marker, hint and error code, in English and Bahasa Indonesia
- [x] CLI: `beez run`, `beez build`, `beez new`, `beez explain`
- [x] Online playground with Beez and JavaScript side by side
- [x] Docs site (this one) with tested examples

**Done when:** a beginner can write and fix their first program in the playground in under 5 minutes.

## Phase 2: sharing Beez (now)

- [x] Publish on npm: `npm install -g beez-lang`
- [ ] Docs site and playground online (`/docs` and `/play` on one domain)
- [x] Docs in Bahasa Indonesia
- [ ] More translations
- [ ] Community space (Discord or GitHub Discussions)
- [ ] Short videos: "build X in 60 seconds with Beez"

## Phase 3: tools

- [x] VS Code extension: `.bz` file icon, syntax highlighting, snippets ([guide](/docs/guides/vscode/))
- [ ] Publish the extension on the VS Code Marketplace
- [ ] Errors right in the editor
- [x] `.bz` file icon design (SVG, PNG, `.ico`, `.icns`)
- [ ] Beez icon in popular icon themes (Material Icon Theme, vscode-icons)
- [ ] Standalone installer that doesn't need Node.js (`bun build --compile`): `.exe` for Windows, `brew` for macOS, `install.sh` for Linux
- [ ] `beez upgrade` and `beez add <package>`

## Phase 4: web apps

- [ ] `beez/web`: a simple server framework for APIs
- [ ] `beez/ui`: tags like `<div>` with `for` and `if` inside, and reactive `state`

## Phase 5: fullstack

- [ ] `beez dev`: frontend and backend together, with automatic reload
- [ ] `beez new` templates for fullstack apps
- [ ] The first real app made by a Beez user (not the core team)

## Phase 6: phone apps

- [ ] `beez/native`: Android and iOS apps with the same ideas as `beez/ui` (`state`, tags, `for`/`if` in tags), built on React Native

## Later, maybe

- Optional static type inference
- Other compiler targets than JavaScript
- A Beez compiler written in Beez
