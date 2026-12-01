# Vishal Aryav Bhandary — Portfolio

Personal site for Vishal Aryav Bhandary, Project Engineer at All Time Plastics.

> I build systems that move data.
> _I write things that move people._

Built with React 19, Vite, Tailwind CSS and Motion.

---

## Editing the content

**Almost everything lives in [`src/data/profile.ts`](src/data/profile.ts).** Projects,
timeline, stack, awards, contact details and the creative sections all read from
that one file — you should rarely need to touch a component to change a fact.

### Project links

A project takes `repo` for its source and `live` for a deployed build. When both
are present the whole card opens the live build — that is the thing a reader
should see first — and `Read the code` becomes its own link stacked above the
card-wide overlay. With only `repo`, the card behaves as it always did. Client
work with neither sets `privateWork: true` instead.

```ts
{
  title: '…',
  repo: 'https://github.com/Vishal-bhandary/…',
  live: 'https://vishal-bhandary.github.io/…/',
}
```

Two lines in there are marked `CONFIRM` because they were inferred rather than
sourced. Check them before deploying:

- `profile.location` — currently Mangaluru
- the All Time Plastics `period` — currently `Jan 2026 — Present`

### Adding your writing

The **Beyond the code** section renders four strands: anchoring, poetry,
books, and reading. Each has an `items: []` array — leave it empty and the card
shows just its description; fill it and a list appears underneath.

```ts
{
  icon: Mic,
  title: 'Anchoring',
  body: '…',
  items: ['Annual Day — Srinivas Institute of Technology', 'IEEE technical fest'],
}
```

To feature a poem large and centred, fill in `featuredWriting`. The block is
hidden entirely while `title` or `lines` is empty:

```ts
export const featuredWriting = {
  title: 'Ledger',
  lines: ['first line', 'second line', '', 'after the break'],
  note: 'Written 2025',
};
```

Set `profile.links.notion` and the closing card in that section turns into a
link to your Notion archive instead of a mail-to.

---

## Design notes

The palette is sampled from the studio portrait rather than picked from a
template: violet for the engineering half, terracotta pulled from the brick
behind him for the writing half, teal from the rim light for data accents. Light
values are deepened from the raw samples so every accent clears WCAG AA as text.

Three typefaces carry three voices — **Fraunces** the writer, **Plus Jakarta
Sans** the person, **JetBrains Mono** the engineer.

The signature element is the progress rail on the right edge: it fills as you
descend and shifts from violet to terracotta at the point where the engineering
work hands over to the writing.

---

## Regenerating the resume

The PDF the site links to is generated, not hand-edited, so it never drifts from
the site content. Edit the lists at the top of
[`scripts/build_resume.py`](scripts/build_resume.py) and run:

```bash
pip install fpdf2
python scripts/build_resume.py
```

It writes `public/Vishal Aryav Bhandary.pdf` and steps the type size down until
everything fits on a single page.

---

## Replacing the photo

```bash
npm run optimize:photo -- path/to/new-photo.jpg
```

Resizes to 1000 px wide and re-encodes to roughly 200 KB, writing to
`src/assets/vishal-hero.jpg`. If the crop sits wrong afterwards, adjust
`object-[center_18%]` in [`src/components/Hero.tsx`](src/components/Hero.tsx).

---

## Running it

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on :5173 |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint |

Deploys as a static site — Vercel, Netlify, Cloudflare Pages or GitHub Pages all
work with no configuration.

## Structure

```
src/
  data/profile.ts       all content
  components/
    ui.tsx              Shell, Reveal, SectionHead, Pill
    Rail.tsx            the scroll rail
    Navbar / Hero / About / Work / Stack / Journey / Beyond / Contact / Footer
  index.css             design tokens, glass system, base styles
  ThemeProvider.tsx     light/dark, persisted to localStorage
```
