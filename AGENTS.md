<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

- Keep portfolio content in `content/portfolio.ts` and UI in `components/portfolio/`; use local public asset paths to preserve demos and screenshots independently of the hosting URL.
- Keep browser state in client-marked project and media modules; leave the page and static sections as server components to limit client JavaScript.
