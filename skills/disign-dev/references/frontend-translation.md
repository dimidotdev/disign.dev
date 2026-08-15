# Frontend translation

Read this reference only when a visual direction must become code or when a UI foundation is being selected.

## Start from the existing system

Inventory the framework, rendering model, CSS strategy, component library, tokens, fonts, icons, asset pipeline, accessibility primitives, and browser support. Prefer extending a coherent system over replacing it.

## Compare foundations only when the foundation is a decision

Skip this section when the project has a confirmed library or when the task merely implements the established system.

Evaluate the existing approach and at least two relevant alternatives:

| Criterion | Question |
| --- | --- |
| Ownership | Does the project own the markup and styling, or inherit a visual doctrine? |
| Accessibility | Are semantics, keyboard behavior, focus, and announcements reliable? |
| Theming | Can tokens express the identity without fighting the library? |
| Coverage | Does it cover the product's actual interaction patterns? |
| Runtime | What client code, CSS, dependencies, and rendering constraints are added? |
| Maintenance | Is the project active, documented, version-compatible, and appropriately licensed? |
| Team fit | Can the developer understand, modify, and debug the result? |

Use headless primitives when visual ownership matters and the team can supply composition. Use a styled system when delivery speed and broad component coverage matter more than complete visual control. Use native HTML and local components when the interaction is simple.

## Create role-based tokens

Prefer semantic roles over component-specific values:

- canvas, surface, elevated surface;
- primary, secondary, and muted text;
- subtle and strong borders;
- accent and accent contrast;
- focus, selection, success, warning, and danger;
- display, body, label, and code typography;
- compact, default, and spacious rhythms;
- shape, depth, duration, and easing roles where needed.

Keep raw scales private to the system. Components should consume roles so the identity can evolve without a global search-and-replace.

## Prove the direction on a representative slice

Choose one surface that contains hierarchy, typography, an action, a state change, and responsive pressure. Implement that slice before expanding the system. Confirm whether the premise survives real content and the current stack.

Cover states that exist in the product: default, hover, focus, active, disabled, loading, empty, error, and success. Do not invent states or components solely to make the system appear complete.

## Recompose responsively

Preserve meaning and priority while changing geometry. Decide what stacks, collapses, becomes scrollable, moves earlier in reading order, or becomes a different interaction. Treat short landscape viewports, zoom, long translations, and touch as composition inputs.

## Use motion selectively

Give movement a job such as orient, reveal, relate, confirm, or emphasize. If no job exists, keep the interface still. Prefer platform-native scrolling and direct input. Provide a complete reduced-motion state rather than merely shortening durations.

## Verify proportionately

For documentation or token proposals, review the document only. For code changes, inspect the representative surface and run the repository's existing relevant checks once. Add tests only when the implementation introduces behavior whose regression risk justifies them and the user has not constrained validation.

Never start watch mode or repeat a failing check without a change intended to fix it.
