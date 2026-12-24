# LegalLife partner preview

This branch contains the source for a standalone bilingual landing page. It has a separate history from the live site on `main`. It only builds the two homepages. Keep the existing service, article and policy pages when planning a future release.

## Local review

Use Bun 1.4.2 and Node.js 22.22 or newer. Leave `VITE_WEBSITE_URL` empty for preview builds.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [Russian](http://localhost:4321/) or [English](http://localhost:4321/en/). Detailed resources open on the existing site.

## Checks

```sh
bun run check
bun run test:website
```

The browser checks use Chrome. See the [website guide](website/README.md) for static files and response headers. Preview deployment is handled separately.

Based on the [Vibe Coding Template](https://github.com/di-sukharev/vibe). See [LICENSE](LICENSE) and [NOTICE](NOTICE).
