# Nidhal Chaabene · Portfolio

My personal website: [nidhalchaabene.com](https://www.nidhalchaabene.com)

Built with Next.js, React and TypeScript, and hosted on Vercel.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. The page updates as you edit the code.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/` | All the text: experience, projects, skills, links |
| `src/components/` | One file per section of the page |
| `src/app/globals.css` | Colours, spacing and animations |
| `src/app/layout.tsx` | Page title, description and fonts |
| `public/assets/` | Photo and resume |

## Check before publishing

```
npm run typecheck
npm run build
```

Every push to `main` is published automatically by Vercel.
