# ALLORA website

Source for **[alloraagent.in](https://alloraagent.in)**, the website of ALLORA, a free-to-use personal AI agent with its own computer. It researches, codes, browses, manages files and automates your work, with integrations, routines, skills, memory, a web app and an Android app.

- Live site: https://alloraagent.in
- Android app: https://alloraagent.in/try

Build the static site (published to the `gh-pages` branch):

```bash
bun install
bun run build:static   # vite build + scripts/prerender-static.mjs -> dist/static
```
