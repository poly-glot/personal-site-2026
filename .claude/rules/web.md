# Web Conventions (Fresh 2.x + Preact, Deno)

The stack version lives in **`deno.json`**: Fresh 2.x (`@fresh/core`),
`@fresh/plugin-vite`, and Vite. Co-located CSS Modules (`*.module.css`) are the
styling mechanism. When this file disagrees with `deno.json`, `deno.json` wins,
so fix this file.

- DO: **Islands hold only interactivity.** Interactive bits go in `islands/`;
  static layout and markup stay in `components/` and route files. Keep islands
  minimal.
- DO: **Island props are JSON-serializable.** Strings, numbers, booleans, plain
  objects, arrays. No functions, class instances, or `Date`s across the island
  boundary.
- DO: **Use `class`, not `className`.** Codebase convention; Preact accepts
  both.
- DO: **Route handlers follow the existing `createDefine`/`PageProps` shape.**
  Don't hand-roll context plumbing.

## Styling

- NEVER: **Inline `style=`.** No `style="..."` or `style={{…}}` in any `.tsx`.
  Lift the rule into the co-located `*.module.css` and reference it via
  `class={styles.x}`. The web-guard hook blocks this. Touching a file with a
  pre-existing inline style makes it yours to clean up; "it was already there"
  is not an excuse.
- DO: **Design tokens over hardcoded values.** Use the custom properties in
  `styles/tokens.css` (`--ink`, `--rule`, `--paper`, the spacing scale) instead
  of literal colors or sizes.
- NEVER: **Raw full-bleed geometry.** Don't write `width: 100vw` with
  `position:absolute; left:50%; transform:translateX(-50%)` for a viewport-wide
  rule or strip. Use the `.bleed-rule` primitive in `styles/utility.css`:
  `class="… bleed-rule" data-bleed="bottom|top|both"`. If `.bleed-rule` doesn't
  cover your case, extend the primitive rather than re-derive the raw block. The
  web-guard hook warns on this. For edge-to-edge row lines inside a list, use
  `.bleed-divider` on each row (a line under every row but the last) and
  `.bleed-divider-top` on the list for an opening line; set
  `--bleed-divider-right` to stop a line short of a neighbouring column, and
  `--bleed-divider-last: ""` on the list to keep the line under its last row.
  Inside the wider `--max-w-bleed` container, `--bleed-wide` is the distance
  from the container's edge to the viewport's edge: the work grid's row rules
  use it (`CaseStudies.module.css`), so the `100vw` sum stays in
  `styles/utility.css`.
- DO: **Close a black band the same way everywhere.** The band is
  `port-foot bleed-panel`. Its eyebrow takes `rule="bleed"`, so the rule runs
  edge to edge while the words keep the text width. Its one call to action is
  the white pill, `.port-foot-cta`; in a case study the first `ClosingLink` gets
  it and the others stay underlined links.
- NEVER: **`--accent` as a text colour on the page.** The orange is 2.04:1 on
  white, and any orange dark enough to pass 4.5:1 reads brown. Text stays ink
  (`--fg`) and carries the orange as a mark: `text-decoration: var(--mark)` with
  `text-underline-offset: var(--mark-offset)`, or `--mark-display` /
  `--mark-display-offset` at display sizes (the "glue" underline). Hover and
  active states add the mark; they never recolour text.
- DO: **Highlight one key sentence with `<Highlight>`**, ink text on
  `--accent-tint`, at most one to a section of a post (approved 29 December
  2026). A tint, because an underlined sentence would read as a link. Leave out
  sentences that contain a link.
- DO: **Use `<LargeWords>` for a short set of named terms** the reader should
  remember, such as the four requirements in the C2PA post. It is still one
  sentence, set in the display face at `--fs-xl`, and it counts as the section's
  highlight.
- DO: **Open a post that has one main point with `<Lead>`**: the point first,
  set in the display face with `<Highlight>` on its key words, then the opening
  paragraph.
- DO: **Use `<Rules>` with one `<Rule sticks misunderstood>` per item for a
  numbered set that the post debates**: a Markdown `##` for the name, then the
  rule. Solid means it holds and dotted means it is misread, so the numerals
  turn from dots to ink as the list goes on. Those numerals are the one
  exception to plain index numbers. The ink fills each numeral down to its
  resting point as it scrolls into view, with a CSS scroll timeline; browsers
  without one, and readers who ask for reduced motion, see the resting state.
  Leave out both props and a `<Rule>` is one compact row with a dotted numeral;
  `mine` marks the rows that are Junaid's with a solid numeral and a "Mine"
  label. When the commentary needs Markdown, put `<Take label>` or
  `<Take dotted label>` inside the rule, and set `number="17"` to keep an item's
  number from an earlier list. A section heading in the same display size goes
  in its own `<Lead>`. `twenty-five-years.mdx` uses all of these.
  `<Lead headline>` makes the lead the page's visible headline: `BlogDetail`
  keeps the title as a screen-reader `h1` and leaves the deck out, for a post
  whose title and deck would say the same thing as its lead.
- DO: **End a post that records someone else's work with `<Credit lead name>`**,
  with the sentence that links to the original inside it. It shares its type
  with the blog introduction, and `BlogDetail` lifts it out of the article so it
  runs full width below the sidebar.
- DO: **Numerals stay plain.** Index numbers, years and eyebrow numerals are ink
  mono at weight 500 with no mark. The mark is for links, emphasis and hover, so
  it keeps meaning "this is interactive or important".
- DO: **`--accent` only where contrast doesn't apply or already passes.** The
  logotype dot, decorative glyphs (quote marks, list dashes, arrows), borders
  and rules. On inverted ink bands use `--accent-on-band`: orange in light mode
  (10:1 on black), the band's ink in dark mode, where the band turns light.

## Product case studies

- DO: **Give a product case study `layout: overview`** (approved 30 December
  2026). People who are not engineers read it as well as people who are, so it
  says less and shows more. `zig-directory.mdx` is the example.
- DO: **Let the frontmatter fill the hero.** The `tagline` is the statement
  beside the name, the film rests on its poster in the accent tint, and the
  three facts are the client, the audience (`story`) and the stack.
- DO: **Use each block for its one job**, in this order: `Brief` says why the
  product exists, with one picture. `Product` shows it, one `ProductScreen` for
  each thing a visitor can do. `Mechanism` explains one hard problem with one
  drawing, and `dark` marks the most important one. `Lesson` says what I
  learned. `Numbers` holds four measured figures. `Posts` lists the blog posts
  that carry the detail. `Closing` ends the page.
- DO: **Use `ProductTour` with two `TourStep`s in place of `Product`** when the
  product is a public site worth walking through (approved 30 December 2026,
  `zig-directory.mdx` is the example). The laptop keeps one distance and never
  zooms, because readers can open the live site from the link in each step. Each
  entry in `screens` is one shot, and its `name` is the step it belongs to. A
  cursor position is a fraction of the page area under the address bar. Without
  WebGL 2 or JavaScript the steps fall back to the `ProductScreen` layout.
- DO: **Take the tour's timing from `src/laptop/timeline.ts`.** `ProductTour`
  works out `--shots` and `--switch` from it and writes them in a `<style>`
  element, the one place a component sets custom properties on the server. The
  section then has its full height before the laptop starts, so nothing below it
  moves.
- NEVER: **Import `timeline.ts` from `src/laptop/scene.ts` or `screen.ts`.** The
  `LaptopScene` island loads both lazily. A module they share with the island
  makes Rollup split the island in two, and Fresh then leaves out its stylesheet
  in the production build only, so every laptop page loses its layout while the
  dev server looks right. Pass the values in, as `shotFrameAt` does.
- NEVER: **Put engineering detail in the page.** Write it as a blog post and add
  the post's id to `Posts`. An id that does not exist stops the page from
  rendering.
- DO: **Build the drawing inside a `Mechanism` in HTML and CSS**, in
  `components/overview/drawings/`, so that it restacks on a phone. It keeps the
  diagram colours: ink for structure, muted for what is secondary, the diagram
  blue for the one focal idea, and a dashed outline for something absent. These
  drawings are the one exception to building diagrams from
  `components/diagrams/parts.tsx`.
- DO: **Give `Numbers` the `long` prop when a figure has five or more
  characters**, such as 632,471. A figure of eight or more characters does not
  fit four across at 1100px, so shorten it.

## Text children

- DO: **Build elements that receive MDX text with `h()`, not JSX.** The prose
  `p`, `li`, `h2` and `h3` in `proseComponents.tsx` do. Preact's precompiled JSX
  escapes string children in place, and when the children mix text with inline
  elements such as a link, the renderer escapes them again, so a quotation mark
  reaches the reader as a literal `&quot;`. `h()` escapes once.
- DO: **Scan every route for `&amp;quot;`, `&amp;amp;` and `&amp;lt;` after
  changing a component that renders `children`.** A page that mixes plain text
  and an inline element is where it shows.

## Links

- DO: **Write external links in MDX as plain Markdown links.** An `http` URL is
  rendered by `proseComponents.a`: `target="_blank"`, `rel="noopener"`, a
  visually hidden "(opens in a new tab)" for screen readers, and the `External`
  arrow for everyone else. Never hand-roll `target="_blank"` in a post.
- DO: **Keep internal links in the same tab.** Relative paths get no attributes
  and no arrow.
- NEVER: **Drop the hidden warning or the arrow to tidy a sentence.** A link
  that opens a new tab without saying so breaks the back button for the people
  who can least afford it.

## Comments

- DO: **Keep comments that explain server/client rendering boundaries, island
  hydration caveats, and accessibility rationale.**
- NEVER: **Write JSDoc that restates a typed prop's default**, like
  `/** @default 10 */` over `pageSize = 10`.

## Verify

Run `deno task check` (fmt check, lint, type-check). For any user-visible
change, `curl` the route and confirm the rendered result yourself — green
type-checks don't catch CSS or visual-width changes. See the verify section of
the root [CLAUDE.md](../../CLAUDE.md).
