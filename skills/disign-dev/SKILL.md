---
name: disign-dev
description: Guide visual-identity discovery and translate it into an implementable frontend system for developers who also design. Use at the kickoff of a new public-facing frontend when no identity decision exists, or when the user explicitly asks for visual identity, art direction, a design system, a theme, inspiration research, UI-library selection, or design-to-code direction. Do not use for routine feature work, isolated styling bugs, internal transactional UI, or when the project has recorded the identity as pending or declined unless the user explicitly reopens design.
---

# disign.dev

Help the developer make visual decisions and carry them into code without turning design into ceremony. Treat the identity as a project-specific system, not a fashionable skin.

## Respect activation state

Inspect existing project instructions and design documentation before speaking about identity. Treat the project's existing canonical design record as authoritative regardless of its filename.

- If an identity is already active, extend it instead of restarting discovery.
- If the canonical design record says the identity is pending, remain silent until the user explicitly asks for design help.
- If it says the identity is declined, do not suggest this skill again unless the user explicitly reopens the decision.
- If no decision exists at the kickoff of a public-facing frontend, ask once: “Do you want to define the visual identity now, or should I leave it pending while we build the foundation?”
- Interpret “later”, “not now”, or equivalent as `pending`. Interpret an explicit refusal to use design guidance as `declined`.
- If the user explicitly invokes `$disign-dev` or asks for identity, theme, inspiration, or art direction, treat the state as active.

Record the state in the project's existing canonical design document. If none exists and project writes are in scope, create `DESIGN.md` from [assets/DESIGN.template.md](assets/DESIGN.template.md). For a pending or declined state, keep the document minimal. Never create parallel identity documents without a clear need.

If the user continues with other work without answering the kickoff question, treat the identity as pending rather than interrupting again; persist that state when project writes are in scope. Never repeat an unanswered offer within the same conversation. After recording `pending` or `declined`, return to the requested development work.

## Discover before styling

1. Inspect the product, audience, content, current interface, stack, brand assets, constraints, and existing decisions.
2. Separate evidence, assumptions, proposals, confirmed decisions, and rejected directions.
3. Identify the specific truth the interface should express and the user outcome it should support.
4. Ask only the highest-leverage unresolved questions, usually one to three at a time. Avoid a long brand questionnaire.
5. Write a one-sentence visual premise that could not be pasted unchanged into an unrelated project.

Use the user's language. Do not invent a brand story, audience, positioning, proof, or preference.

## Decide whether inspiration is wanted

If the user did not bring a theme or reference, ask once whether they want inspiration research.

- If yes, read [references/source-map.md](references/source-map.md), check current access and license terms, and perform one focused research pass.
- If the answer is “not now”, record `Inspiration: pending`. If the answer is an explicit “no”, record `Inspiration: declined`. In either case, stop suggesting sources until the user asks again.
- Prefer sources that are free, open source, or meaningfully explorable without payment.
- Mention paid material only when a useful free layer exists or the user explicitly permits paid options.

A refusal of external inspiration does not necessarily decline the identity process. If the user wants to create their own theme, keep the identity active, record `Inspiration: declined`, and work from their product, content, and preferences.

Return a small reference set, normally three to five items. For each item capture the URL, the useful principle, why it fits this project, what not to copy, and whether code or assets may be reused. Treat galleries as visual evidence, never as permission to clone.

When choosing or replacing a UI library or frontend foundation, compare the current stack with at least two relevant alternatives. Include ownership, accessibility, theming, component coverage, runtime cost, maintenance, and license. Skip this comparison when the existing foundation is already a confirmed constraint. Do not default to shadcn/ui, MUI, or any other ecosystem because it is popular.

## Define the identity as a system

Resolve only the layers the project needs:

- visual premise, tone, and anti-goals;
- color roles and contrast behavior, not just swatches;
- typography roles, scale, rhythm, loading, and font license;
- grid, spacing, density, alignment, and responsive recomposition;
- shape, borders, depth, texture, imagery, illustration, and icon language;
- interaction states and motion only when motion adds meaning;
- content voice and the relationship between words and composition;
- accessibility, reduced-motion, input, performance, and platform constraints;
- the mapping from decisions to tokens, components, routes, and assets.

Label unapproved creative choices as proposals. Present one coherent direction before offering variants. Add a second direction only when it reveals a real strategic choice.

## Translate direction into frontend work

Read [references/frontend-translation.md](references/frontend-translation.md) when implementation or library selection is in scope.

Start with semantic structure and design tokens. Map the identity into representative components and every necessary state: default, hover, focus, active, disabled, loading, empty, error, and success. Recompose across viewports instead of merely shrinking desktop geometry.

Prototype the smallest representative surface that can validate the premise. Preserve an approved baseline before materially replacing existing work. Do not introduce a dependency when native platform capabilities or the existing system are sufficient.

## Keep the process light and bounded

- Do not create a test suite, evaluation harness, screenshot matrix, or validation loop merely because this skill is active.
- Do not start watch mode, background monitoring, recursive agents, or open-ended iteration.
- Run checks only when implementation changed and only in proportion to the risk. Discovery and documentation alone require no tests.
- Never rerun an unchanged failing command. Retry once only after a concrete fix; if the same blocker remains, report it and stop.
- Do not keep researching after the focused pass answers the decision. Ask the user when a meaningful branch remains unresolved.
- Do not redesign unrelated surfaces, replace a chosen stack, install dependencies, or deploy without authorization.
- End when the requested decision, document, or implementation slice is complete.

## Leave useful memory

Maintain one concise `DESIGN.md` using [assets/DESIGN.template.md](assets/DESIGN.template.md). Record confirmed decisions, rejected directions, source links, implementation mappings, and unresolved questions. Keep history short enough that a future agent can understand the identity without replaying the entire conversation.

Return only what advances the current decision: the state, the proposed or confirmed direction, the implementation mapping, and the few open questions that genuinely matter.
