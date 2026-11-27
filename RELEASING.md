# Releasing Beez

Beez is published as two npm packages:

| Package | What it is |
| --- | --- |
| `@beez-lang/compiler` | The compiler library (used by the CLI, the playground and tools) |
| `beez-lang` | The CLI. Installs the `beez` command |

## One-time setup

1. Create an npm account, then create the free npm organization **beez-lang** (npmjs.com → Add Organization). The `@beez-lang/compiler` package lives in it.
2. Create an npm **granular access token** with publish rights for the `beez-lang` package and the `@beez-lang` scope.
3. In the GitHub repository: Settings → Secrets and variables → Actions → add the token as `NPM_TOKEN`.

## Making a release

1. Update the version in all three places (they must match):
   - `packages/compiler/package.json` → `version`
   - `packages/cli/package.json` → `version` and `dependencies["@beez-lang/compiler"]`
   - `packages/compiler/src/index.ts` → `VERSION`
2. Check: `node scripts/check-version.mjs 0.2.0`
3. Commit, then tag and push:
   ```sh
   git tag v0.2.0
   git push origin main --tags
   ```
4. The **Release** workflow runs the tests and publishes both packages to npm, with provenance.

## Publishing by hand (first release)

```sh
npm login
npm test
npm publish -w @beez-lang/compiler --access public
npm publish -w beez-lang --access public
```

Always publish the compiler first: the CLI depends on it.

## Docs site and playground (Vercel)

`vercel.json` builds everything into one site:

- `/` landing page, `/docs` documentation, `/id/...` Indonesian docs
- `/play` the playground

In Vercel: import the GitHub repository, keep the root directory as the repository root. The settings come from `vercel.json`. Every push to `main` deploys; pull requests get preview deployments.

When the domain is chosen, set it in `apps/site/astro.config.mjs` (`site`) so the sitemap uses it.
