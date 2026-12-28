# Quoc Anh Ho · Personal website

A light-mode personal website for **https://quocanhho.github.io/**. Home, Blog, Research, Teaching and Projects are separate static pages.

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

Add a blog post by copying `content/posts/welcome.md` to a new `.md` file. Give it a unique lowercase, hyphenated `slug`. The date format is `YYYY-MM-DD`. The build creates the post page, blog listing, RSS feed and sitemap automatically. Supported Markdown: headings, paragraphs, bulleted lists, links, bold, italics, inline code, fenced code and simple blockquotes. For an image, put the file in `assets/posts/` and write `![description](../assets/posts/name.jpg "caption")` on its own line. Images on consecutive lines are shown side by side. For a YouTube Short, write `!video[title](https://www.youtube.com/shorts/ID)` on its own line. For a full-length video, use `!video[title](https://youtu.be/ID)`. Raw HTML is escaped. There is no online login or editor; posts are written in the repository and published when pushed.

The welcome post is introductory draft copy written when setting up this site. Review or replace it in your own voice. Future-dated posts are published immediately; remove unfinished posts from `content/posts` until ready.

Each blog preview includes a clickable thumbnail. Choose it in the post's front matter (between the `---` lines):

```yaml
thumbnail: assets/posts/my-photo.jpg
thumbnailAlt: A short description of the photo
```

Put your photo in `assets/posts/` and use its path from the website root, without `../`. You can also use an HTTPS image URL, such as your video's YouTube thumbnail. If no thumbnail is set, the preview uses the profile portrait. Images crop to a consistent landscape shape and stack above the text on phones.

## Publish with GitHub Pages

1. Use the public repository **QuocAnhHo/quocanhho.github.io**.
2. Put the contents of this `website` folder at the repository root. Do not upload the parent workspace, original `CV` folder or `avatar.jfif`.
3. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
4. Push to `main`, or run **Publish personal website** from the Actions tab.

The workflow builds and checks the website and publishes **only `dist/`**. The site URL is **https://quocanhho.github.io/**. Repository names for a user Pages site use the lowercase GitHub username.

## Verification

`npm run check` checks every generated page’s local links and assets, metadata, headings and IDs, safe external-tab links, and the publication boundary. Search and research filters, citation copy, navigation and mobile layout are also checked in the browser during development.
