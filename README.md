# Quoc Anh Ho · Personal website

A light-mode personal website for **https://quocanhho.github.io/**, inspired by the simple academic layout of Gilliane De Gorostiza-Roudnitski’s site. Home, Blog, Research, Teaching and Projects are separate static pages. The CV is withheld while the owner updates it.

## Preview locally

Requires Node.js 20 or newer. No third-party JavaScript dependencies or install step.

```sh
node scripts/build.mjs
node scripts/check.mjs
node scripts/serve.mjs
```

Open **http://127.0.0.1:4173**. Rebuild and refresh after editing.

## Edit your content

| Content | File |
| --- | --- |
| Introduction, social and family links, career, education, professional development, awards and interests | `content/profile.json` |
| Publications, thesis and contributed works | `content/research.json` |
| VNStats and Vietnam–US trade links and descriptions | `content/projects.json` |
| Courses, teaching roles and dates | `content/teaching.json` |
| Blog posts | `content/posts/*.md` |
| Visual design | `assets/styles.css` |
| Shared page templates | `scripts/build.mjs` |

Add a blog post by copying `content/posts/welcome.md` to a new `.md` file. Give it a unique lowercase, hyphenated `slug`. The date format is `YYYY-MM-DD`. The build creates the post page, blog listing, RSS feed and sitemap automatically. Supported Markdown: headings, paragraphs, bulleted lists, links, bold, italics, inline code, fenced code and simple blockquotes. Raw HTML is escaped. There is no online login or editor; posts are written in the repository and published when pushed.

The welcome post is introductory draft copy written when setting up this site. Review or replace it in your own voice. Future-dated posts are published immediately; remove unfinished posts from `content/posts` until ready.

## Publish with GitHub Pages

1. Use the public repository **QuocAnhHo/quocanhho.github.io**.
2. Put the contents of this `website` folder at the repository root. Do not upload the parent workspace, original `CV` folder or `avatar.jfif`.
3. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
4. Push to `main`, or run **Publish personal website** from the Actions tab.

The workflow builds and checks the website and publishes **only `dist/`**. The site URL is **https://quocanhho.github.io/**. Repository names for a user Pages site use the lowercase GitHub username.

## Content sources and review notes

- Professional summary: the supplied CVs, updated with career dates, study periods, awards and current Pharmacy Guild employment directly supplied by the owner. The national and provincial school physics awards are dated 2005 and 2004 respectively, as confirmed by the owner.
- Teaching: course names and roles from the supplied September 2025 CV; historical dates and Australia Awards tutoring from the July 2023 CV. Undocumented tutoring dates are omitted.
- Personal interests and preferred project links: directly supplied by the owner.
- Portrait: the supplied `avatar.jfif`, copied as a JPEG to `assets/portrait.jpg`.
- Publications: DOI publisher records and ANU institutional records. The 2026 rice-farming paper is published, and the 2024 Fulbright Review article is published despite its older CV entry saying submitted.
- Research contributions are labelled separately from co-authored articles. The 2021 ACIAR report explicitly credits data processing, literature synthesis and report writing.
- The original two contributed reports are now under Reports. Additional contributed works are owner-attested; linked source records establish the project or document identity. Older MPI items without a verified public URL are displayed without a link. The Tonga report was published in 2026, following the owner’s 2025 consultancy.
- The journal listings omit author names; full author metadata is retained for the Copy citation action.
- Barcelona and APEC course certificates are listed as Professional development, rather than full academic degrees or competitive awards.
- VNStats and Vietnam–US trade descriptions: the owner’s public GitHub repository READMEs. The owner requested `http://vnstats.com/` as the preferred VNStats link.
- Project illustrations are decorative artwork, not empirical charts or reported statistics.

The portrait is published with the owner’s explicit permission. The CV PDF and its generation script are retained locally outside this publishing folder until the owner supplies an updated CV. Nothing in the original private CV folder is included in this repository. The build and checks exclude the withheld CV.

## Verification

`npm run check` checks every generated page’s local links and assets, metadata, headings and IDs, safe external-tab links, and the publication boundary. Search and research filters, citation copy, navigation and mobile layout are also checked in the browser during development.
