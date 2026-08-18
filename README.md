<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./brand/icon.svg">
    <img alt="disign.dev" src="./brand/favicon.svg" width="88" height="88">
  </picture>
</p>

# disign.dev

Visual identity and frontend direction for developers who also design.

`disign.dev` is a website and a lightweight Codex skill for discovering a project's own visual identity, researching useful references, comparing frontend foundations, documenting decisions, and translating direction into code. It guides judgment without creating a process that competes with the work.

The canonical brand and Open Design handoff live in [`DESIGN.md`](./DESIGN.md).

## Install

The recommended path is Codex's skill installer. Invoke `$skill-installer` and ask:

```text
Install the disign-dev skill from https://github.com/dimidotdev/disign.dev/tree/main/skills/disign-dev
```

Em português:

```text
Instale a skill disign-dev de https://github.com/dimidotdev/disign.dev/tree/main/skills/disign-dev
```

For a manual user-scoped installation:

```sh
git clone --depth 1 https://github.com/dimidotdev/disign.dev.git
mkdir -p ~/.agents/skills/disign-dev
cp -R disign.dev/skills/disign-dev/. ~/.agents/skills/disign-dev/
```

Codex discovers skill changes automatically. Restart Codex if the skill does not appear.

Official reference: [Build skills — OpenAI Developers](https://developers.openai.com/codex/skills/).

## Use

Invoke it explicitly when you want a visual decision:

```text
$disign-dev Help me define the visual identity for this frontend.
```

At the kickoff of a public-facing frontend with no identity decision, the skill may ask once whether to define it now or leave it pending. It records one of three states in the project's design document:

- `active`: discovery or implementation is in progress;
- `pending`: continue building without repeating the design prompt;
- `declined`: do not suggest the skill again unless the user reopens it.

The skill is intentionally quiet during routine feature work and isolated styling fixes.

## Website development

The website currently contains its first narrative arc: a timed, non-scroll-driven image expansion, the opening manifesto, a reversed shared-image handoff into a six-study accordion, and six editorial chapters reached through reversible photographic covers.

Requires Node.js `^20.19.0` or `>=22.12.0`.

```sh
npm ci
npm run dev
```

Create a production build locally with:

```sh
npm run build
```

The public website is deployed as a Cloudflare Worker with Static Assets:

- production: <https://disign.dev>
- Worker: `disign-dev`
- deployment configuration: [`wrangler.jsonc`](./wrangler.jsonc)

Build and deploy the current working tree with:

```sh
npm run deploy
```

The Cloudflare Pages builds remain available as development and recovery previews:

- stable development alias: <https://development.disign-dev-preview.pages.dev>
- approved immutable build: <https://7b623edc.disign-dev-preview.pages.dev>

The apex domain is attached directly to the Worker; `www.disign.dev` is intentionally left unconfigured.

## What it leaves behind

- one concise `DESIGN.md`, not a documentation maze;
- a project-specific visual premise;
- selected references with reuse and license notes;
- color, type, composition, imagery, interaction, and voice decisions;
- a direct mapping to tokens, components, states, and responsive behavior;
- a short decision history for the next developer or agent.

It does not create test suites, watch processes, recursive evaluations, or open-ended validation loops. Existing project checks are used only when code changes justify them.

## Brand assets

- [`brand/favicon.svg`](./brand/favicon.svg): black field with a white lower-left dot;
- [`brand/icon.svg`](./brand/icon.svg): white field with a black lower-left dot;
- [`public/favicon.svg`](./public/favicon.svg): ready for the future website.
- [`public/icon.svg`](./public/icon.svg): website-ready primary logo.

The dot diameter is 20% of the square and remains inside its bounds.

## Repository

The distributable skill lives in [`skills/disign-dev`](./skills/disign-dev). The repository root contains the `disign.dev` website and shared brand assets.

## License

MIT. Third-party references and components retain their own licenses.
