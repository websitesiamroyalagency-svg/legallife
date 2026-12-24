# Website

React Router prerenders the LegalLife landing page in Russian at `/` and English at `/en/`. The former `/?lang=en` partner link still works after hydration. Service pages, articles and policies remain on the existing domain.

Run the site from the repository root:

```bash
bun run dev
```

The development server uses `http://localhost:4321`. A production build is written to `website/build/client` and does not require a Node.js server.

Register routes in `src/routes.ts`. Keep page sections in `src/components/landing`, shared primitives in `src/components/ui`, and global styles in `src/styles`.

Leave `VITE_WEBSITE_URL` empty for review builds. Both pages then request `noindex` and omit production URLs and business markup. For production, set an HTTP(S) origin such as `https://legallife.info` to emit per-language canonicals, reciprocal alternate links, Open Graph URLs and business metadata. A port and a trailing slash are allowed. Do not put secrets in any `VITE_*` variable.

## Static security headers

The build generates `website/build/client/_headers` for Netlify from the final HTML. Keep it with the matching HTML and assets. Post-build changes to inline scripts invalidate the Content Security Policy hashes. Rebuild after any change and restart Vite preview so it loads the new headers.

Run `bun run test:website` from the repository root to check the headers and interactions with Vite preview. A basic static file server may ignore `_headers`. Verify the actual HTTPS response headers again after deployment.

For partner reviews, prepare a separate copy with preview-only indexing and cache rules. Keep the original build available for comparison.
