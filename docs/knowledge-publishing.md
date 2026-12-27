# Publishing knowledge articles

Articles are files in Git. The build reads and validates them and generates
the pages, navigation between languages, sitemap, structured data and preview
images. An ordinary article needs new files in `content/knowledge/` only; no
code, dictionary or route changes.

## Quick start

1. Copy `docs/knowledge-article-template/` to `content/knowledge/<id>/`.
2. Edit `article.yaml`, `de.md` and `en.md`; put images into `assets/`.
3. Set `status: published` and run `npm run dev` to preview.
4. Run the [checks](#preview-and-checks), then review and commit.

## Folder structure

```
content/knowledge/
  what-is-local-ai/     # id, lowercase kebab-case, same as `id`
    article.yaml        # shared by both languages
    de.md               # German texts and body
    en.md               # English texts and body
    assets/             # optional images
```

Shared values exist once, in `article.yaml`, so the two languages cannot drift
apart. The Markdown files hold only what differs by language.

| Page     | German                 | English                 |
| -------- | ---------------------- | ----------------------- |
| Overview | `/de/wissen`           | `/en/insights`          |
| Article  | `/de/wissen/<de slug>` | `/en/insights/<en slug>` |

## Languages and slugs

`de.md` and `en.md` in one folder are translations of each other. Slugs may
and should differ. The language switcher, canonical and hreflang follow the
folder, not the slug. A slug must be unique within its language.

Do not change the slug of a published article. If it is unavoidable, add a
permanent redirect in `next.config.ts`.

## Fields in article.yaml

| Field         | Required | Content |
| ------------- | -------- | ------- |
| `id`          | yes | Folder name. Other articles refer to it. |
| `status`      | yes | `draft` or `published` |
| `category`    | yes | `benchmarks`, `local-ai`, `engineering`, `practice` |
| `type`        | yes | `explainer`, `insight`, `benchmark`, `evaluation`, `experiment` |
| `tags`        | no  | List; one text for both languages or `{ de: …, en: … }` |
| `publishedAt` | yes | `YYYY-MM-DD`, not in the future (Swiss time) |
| `updatedAt`   | no  | Only after a change to the content |
| `featured`    | no  | `true` for the large position; the newest featured article wins |
| `cover`       | no  | `assets/<file>`; needs `coverAlt` in both languages |
| `related`     | no  | List of article ids. Without it, shared tags and category decide. |
| `services`    | no  | See [services](#services) |
| `product`     | no  | `mainsches-hub`, if the article is about it |
| `linkedinUrl` | no  | See [LinkedIn](#linkedin) |
| `sources`     | no  | `id`, `title`, `publisher`, `url`, `accessed` |
| `benchmark`   | no  | `testedOn` and `environment` (list of `label`, `value`) |

Author and publisher are always Mainsches and are not a field. Unknown fields
are errors, so typing mistakes do not go unnoticed.

## Fields in de.md and en.md

| Field         | Required | Content |
| ------------- | -------- | ------- |
| `locale`      | yes | `de` or `en`, same as the file name |
| `slug`        | yes | Lowercase letters a-z, digits, hyphens |
| `title`       | yes | Headline, up to 140 characters |
| `seoTitle`    | if long | Needed when title plus ` \| Mainsches` exceeds 70 characters |
| `description` | yes | 50 to 180 characters, for search engines |
| `summary`     | yes | 40 to 360 characters, visible introduction |
| `keyFindings` | no  | List; same number of entries in both languages |
| `coverAlt`    | with cover | Alternative text |

Put texts that contain a colon in quotation marks: `title: "Test: Ergebnis"`.

## Markdown

Paragraphs, emphasis, lists, quotations, code blocks, tables, footnotes and
images work as usual. HTML and MDX are rejected.

| Purpose | Syntax |
| ------- | ------ |
| Headings | `##` to `####`, no skipped levels. The title is the only h1. |
| Fixed anchor | `## Kosten {#kosten}`; otherwise derived from the text |
| External link | `[Text](https://…)` |
| Heading in the article | `[Text](#kosten)` |
| Page of this website | `[Text](/de/security)` |
| Another article | `[Text](article:<id>)` or `article:<id>#anchor` |
| Service | `[Text](service:assessment)` |
| Source reference | `[](source:<id>)`, shown as a number |
| Footnote | `Text[^1]` and `[^1]: Anmerkung` |

Set anchors explicitly for sections that others may link to, so that a later
change to the heading does not break links.

### Callouts

```markdown
> [!MEASURED]
> Text
```

| Marker | Use |
| ------ | --- |
| `DEFINITION` | Meaning of a term |
| `MEASURED` | Result of our own documented measurement |
| `OBSERVATION` | Seen, but not measured systematically |
| `INTERPRETATION` | Our reading of the results |
| `HYPOTHESIS` | Assumption not yet tested |
| `LIMITATION` | What the results do not show |

### Tables

A caption directly above is required (`Tabelle:` or `Table:`):

```markdown
Tabelle: Speicherbedarf nach Modell

| Modell | Speicher (GB) |
| --- | ---: |
| A | 8 |
```

### Charts

Charts are bar charts and at the same time readable data tables. `note` states
where the numbers come from. Values must be equal in both languages.

````markdown
```chart
title: Durchsatz nach Konfiguration
unit: Token/s
better: higher
note: Eigene Messung vom 5. Januar 2026, Median aus zehn Durchläufen.
data:
  - { label: Konfiguration A, value: 42.5 }
  - { label: Konfiguration B, value: 21 }
```
````

`better` is optional (`higher` or `lower`).

### Images

```markdown
![Alternativtext](assets/aufbau.png "Bildunterschrift")
```

An image stands alone in its paragraph. PNG, JPG, WebP and AVIF directly in
`assets/` are allowed; file names use lowercase letters, digits, `-` and `_`.
SVG is not allowed because it can contain scripts. Only images used by a
published article become public. Remove confidential content and metadata
before adding a file, since everything in Git stays in its history.

## Sources

List only pages you have opened, with the access date. Prefer primary sources.
All listed sources appear at the end of the article in the listed order.
`title`, `publisher` and `url` accept `{ de: …, en: … }`.

## Technical articles

For `benchmark`, `evaluation` and `experiment`, describe: question, setup,
method, results, interpretation, limitations. State hardware, software
versions, settings, date and number of runs. Publish only values with
documented raw data. Product and technology names are fine here when they are
verified, but internal architecture, private paths and credentials are not.
n8n is not named in connection with Mainsches Hub.

## Services

`services` shows links at the end of the article:

| Identifier | Target |
| ---------- | ------ |
| `localAi` | Local AI page |
| `assessment` | Suitability check |
| `toolConsulting`, `localAiIntegration`, `customAiDevelopment`, `potentialAnalysis`, `starterCourses`, `automation`, `aiWebsites` | Entry on the services page |

The identifiers are defined in `src/lib/knowledge/config.ts`, their addresses
in `src/lib/knowledge/links.ts`.

## Drafts and publication

A draft appears nowhere: no page, list, search data, sitemap, preview image or
public asset. It may be incomplete. Only its `status` is read, so it is not
validated either. There is no preview address for drafts. To preview one, set
`status: published` locally and do not commit that until it is approved.

**Never commit `status: published` for a draft by mistake.** Before every
commit, run `git diff` and confirm that `article.yaml` still shows `draft` if
the article is not ready for the public site. A temporary local switch to
`published` is only for preview and checks: set `status` back to `draft` when
you are done, even if a check failed or you were interrupted. Do not push or
deploy with an unintended `published` status.

To publish: check both languages, set `publishedAt` (after owner confirmation),
set `status: published`, run the [checks](#preview-and-checks), review
`git diff` one last time, then commit and deploy. A future date is an error;
there is no scheduled publication.

To withdraw an article, set it back to `draft` and deploy. Published articles
that link to it are then reported as errors.

## LinkedIn

The article on mainsches.com is the original. After deployment, share its
address on the company page. Then add the address of the post as `linkedinUrl`
(`https://www.linkedin.com/posts/…`, `/feed/update/…` or `/pulse/…`). The
article then shows a link to the discussion. Nothing is posted automatically
and no LinkedIn code is loaded.

## Validation errors

The build stops and lists all problems with file and field or line:

```
Knowledge content is invalid (2):
  - my-article/en.md: required translation is missing; published articles need de.md and en.md
  - my-article/de.md:24: raw HTML is not allowed
```

| Message | Solution |
| ------- | -------- |
| `frontmatter is not valid YAML` | Often a text with a colon and without quotation marks |
| `slug: … is already used by …` | Choose another slug |
| `… is in the future` | Correct the date |
| `browser title … has … characters` | Add `seoTitle` |
| `article "…" is still a draft` | Publish it first or remove the link |
| `table needs a caption` | Add `Tabelle: …` / `Table: …` directly above |
| `heading level skipped` | Use `###` after `##` |
| `values in de.md and en.md differ` | Align the chart numbers |

## Preview and checks

```bash
npm run dev                   # preview, reads changes on reload

npm run lint
npm run typecheck
npm test
npm run build                 # validates all published articles
npm run start -- -p 4000      # production build on http://localhost:4000
npm run test:e2e              # needs the build
```

The tests read the list of articles from the content folder; a new article
needs no changes there.

## Technical decisions

- **Files instead of a CMS**: versioned, reviewable, no running service.
- **Own renderer for an allowed subset of Markdown** (`src/lib/knowledge/`,
  `src/components/knowledge/ArticleBody.tsx`): the parsed text is turned into
  React elements. No HTML string is created, so nothing can be injected.
- **Drafts are removed when loading**, before any page sees them.
- **Shared data in one file**, language data in two.
- **Localized slug pairs come from the content**, so the language switcher
  also works without JavaScript.
