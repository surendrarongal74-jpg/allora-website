# ALLORA website

Source for **[allora.2bd.net](https://allora.2bd.net)**, the website of ALLORA, a free, open-source personal AI agent with its own computer. It researches, codes, browses, manages files and automates your work, with integrations, routines, skills, memory, a web app and an Android app.

- Live site: https://allora.2bd.net
- Android app: https://allora.2bd.net/try
- Agent source code: https://github.com/surendrarongal74-jpg/allora-agent

Build the static site (published to the `gh-pages` branch):

```bash
bun install
bun run build:static   # vite build + scripts/prerender-static.mjs -> dist/static
```
