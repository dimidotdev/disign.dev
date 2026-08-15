# Inspiration and frontend source map

Snapshot: 2026-08-15. Read this reference only after the user opts into inspiration research or asks for a UI foundation. Access, prices, catalogs, and licenses can change; verify the live source before reusing code or assets.

## Research rules

- Public access permits observation, not copying.
- Prefer a focused set of three to five references from at least two source types.
- Record the original URL, author when available, useful principle, project translation, what not to copy, and reuse terms.
- Prefer free and open-source material. Do not lead the user into a purchase or account requirement without explicit interest.
- Check the license of the exact component, asset, font, icon, or demo. A library built around an MIT project does not automatically inherit MIT.
- Compare the existing frontend foundation with at least two relevant alternatives before recommending migration.

## Code-capable sources

| Source | Access and reuse snapshot | Best for | Caution |
| --- | --- | --- | --- |
| [shadcn/ui Blocks](https://ui.shadcn.com/blocks) | Free; [MIT repository](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md) | Open-code React patterns, dashboards, authentication, and application shells | Adapt framework-specific routing and data assumptions; do not preserve the default look automatically |
| [Tailark OSS](https://github.com/tailark/blocks) | Free MIT registry; commercial Tailark material is separate | Marketing sections using shadcn-compatible Base UI or Radix primitives | Confirm that the selected item comes from the OSS registry |
| [HyperUI](https://hyperui.dev/) | Free [MIT](https://github.com/markmead/hyperui/blob/main/LICENSE) HTML and Tailwind components | Low-runtime layout, forms, marketing, and commerce structure | Supply framework behavior and accessibility semantics where the snippet does not |
| [Base UI](https://base-ui.com/), [Radix Primitives](https://www.radix-ui.com/primitives), and [React Aria](https://react-spectrum.adobe.com/react-aria/) | Base UI and Radix are MIT; React Aria is Apache-2.0 | Accessible behavior with full visual ownership | Headless primitives still require coherent styling and state composition |
| [MUI](https://mui.com/material-ui/) | Material UI core is [MIT](https://github.com/mui/material-ui/blob/master/LICENSE); official free templates exist | Dense product UI, data entry, and broad component coverage | Material styling, Emotion, MUI X Pro, and store assets are separate decisions |
| [Mantine](https://mantine.dev/) and [Chakra UI](https://chakra-ui.com/) | MIT React systems | Product UI that benefits from a complete styled foundation | Compare their visual doctrine and runtime with the project's existing system |
| [Magic UI](https://magicui.design/docs) | Core is [MIT](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md); Pro material is paid | Copy-paste React/Tailwind motion and marketing details | Use effects selectively; templates may assume Next.js |
| [Motion Primitives](https://motion-primitives.com/) | [MIT](https://github.com/ibelick/motion-primitives/blob/main/LICENCE.md); currently beta | Small, composable React motion behaviors | Confirm API stability and provide reduced-motion behavior |
| [Kibo UI](https://www.kibo-ui.com/) | [MIT](https://github.com/shadcnblocks/kibo/blob/main/license.md) shadcn registry | Accessible compound product components | Inspect dependencies and avoid importing coverage the product does not need |
| [Flowbite](https://flowbite.com/) | Core is [MIT](https://github.com/themesberg/flowbite/blob/main/LICENSE.md); Pro, Blocks, and Figma products are separate | Broad Tailwind catalog across frameworks | A full integration may duplicate an existing primitive and theme layer |
| [React Bits](https://reactbits.dev/) | Free catalog plus Pro; [MIT + Commons Clause](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md), not OSI open source | React text, background, and interaction effects | Application use is allowed, but component resale, sublicensing, and redistribution are restricted |
| [Aceternity UI](https://ui.aceternity.com/) | Free tier plus paid access under a [custom license](https://ui.aceternity.com/licence) | Strong React/Tailwind/Motion effects and visual reference | End-product use and source redistribution are different rights; verify the exact item |
| [shadcncraft](https://shadcncraft.com/blocks) | Free starter plus paid catalog under a [custom license](https://shadcncraft.com/license); some items are explicitly OSS | Figma-to-React systems and Base UI/Radix-compatible blocks | “Free” does not mean MIT; use only the tier and license actually granted |

## Visual and interaction research

Treat these as observation sources unless an exact downloadable resource grants reuse rights.

| Source | Free layer and limitation | Useful lens |
| --- | --- | --- |
| [Awwwards](https://www.awwwards.com/) | Public winners and nominees; Pro, Academy, marketplace, and submissions can be paid | High-impact art direction, experimental motion, and studio work; balance its awards bias with practical sources |
| [SiteInspire](https://www.siteinspire.com/) | Public curated gallery and filters; account for saved collections | Editorial web composition across styles and industries |
| [Recent](https://recent.design/) | Public feed; it replaced the former Godly gallery | Current launch and marketing design. Do not list Godly as a separate active source |
| [Lapa Ninja](https://www.lapa.ninja/) | Public landing-page gallery when available; templates and external assets have separate terms | Landing-page hierarchy and section patterns |
| [Land-book](https://land-book.com/) | Public gallery with limits; Pro adds unrestricted navigation and filters; templates are mixed | Full sites, sections, and motion references |
| [One Page Love](https://onepagelove.com/) | Public gallery and a free-template subset; other templates may be paid | Single-page narrative, landing structure, and focused conversion |
| [Codrops](https://tympanus.net/codrops/) | Public articles and demos; downloadable demos are generally MIT unless stated, while freebies cannot be redistributed or resold | The strongest bridge between experimental web design and implementable technique |
| [Minimal Gallery](https://minimal.gallery/), [Httpster](https://httpster.net/), and [Hoverstat.es](https://www.hoverstat.es/) | Public galleries | Minimal composition, broader creative work, and interaction-focused references respectively |
| [Component Gallery](https://component.gallery/) | Free public index with links to many design systems and implementations | Compare component anatomy, accessibility guidance, and naming across systems |
| [CodePen](https://codepen.io/trending) | Public pens are generally MIT under CodePen terms; imported assets retain their own rights | Executable interaction experiments and isolated techniques |
| [Made in Webflow](https://webflow.com/made-in-webflow) | Public showcase; an account is needed to clone or edit cloneable projects | Inspect complete responsive builds and interactions without assuming source reuse |
| [Behance](https://www.behance.net/) and [Dribbble](https://dribbble.com/) | Public portfolios/shots with paid account layers; rights vary by creator and project | Brand breadth and visual trends, not implementation evidence or permission |
| [Mobbin](https://mobbin.com/) | Very limited free recency sample; search, flows, history, and broader access are paid | Production product flows only when the free layer answers the question or the user already has access |
| [Figma Community](https://www.figma.com/community) | Mixed free and paid resources; account required for many actions; free Community files use CC BY 4.0 and require attribution | Design systems, UI kits, variables, and component anatomy; retain attribution and verify embedded assets |
| [Framer Marketplace](https://www.framer.com/community/marketplace/templates/) | Large free subset plus paid templates | Marketing composition and interaction reference; Framer-specific implementation may not transfer directly |

`curated.design` now redirects to Craftwork's curated collection. `godly.website` redirects to Recent. Follow the current destination and avoid presenting redirects as independent sources.

## Extract principles rather than pages

For every selected reference, translate observation through this chain:

`observed choice → user or brand effect → project-specific principle → implementation candidate`

Examples of legitimate principles include typographic contrast, information density, grid behavior, reveal order, focus treatment, or responsive reordering. A screenshot, exact section sequence, proprietary illustration, brand device, or signature animation is not a principle.

Before adopting reusable code, check semantics, keyboard behavior, assistive-technology output, responsive behavior, reduced motion, dependencies, payload, and the exact license. Record required attribution or notices in `DESIGN.md` and the project where the asset ships.
