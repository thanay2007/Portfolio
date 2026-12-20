# Thanay Bodda | Portfolio

I'm an AI undergraduate at SVNIT and a full-stack developer. This portfolio brings together my web applications, applied machine learning projects, and research on movie recommendation systems. It also covers my work as Cloud Computing Lead at GDGC SVNIT and my hackathon results.

[Live portfolio](https://thanay-bodda-portfolio.vercel.app) · [Résumé](https://drive.google.com/drive/folders/1nutWEfVDLMc-x0GFgavIfWIWdKBs_poI?usp=sharing) · [LinkedIn](https://www.linkedin.com/in/thanay-bodda-b0972b170/) · [GitHub](https://github.com/thanay2007)

## Selected projects

| Project | What it does |
| --- | --- |
| [Sentinel](https://github.com/thanay2007/Sentinel) | Analyzes sentiment in social media posts across languages and includes a multilingual voice assistant. |
| [Stride](https://github.com/thanay2007/Stride) | Combines a footwear storefront with 360° previews, 3D customization, and an admin console. |
| [ModelServe](https://github.com/thanay2007/ModelServe) | Serves ONNX models with deadline-aware batching and tools for inspecting inference latency. |
| [CodeLens](https://github.com/thanay2007/CodeLens) | Helps developers understand a repository through a file explorer, architecture diagrams, and source-grounded answers. |
| [Rail Relay](https://github.com/MukheshTeja/AWS-FOGMODE) | Plans rail journeys in India and helps travelers compare transfer time, platform walks, and forecast visibility. |
| [Rabuste](https://github.com/ArnavB11/GWOC-26-MOGS) | A café storefront with a menu, cart, simulated checkout, and an AI menu assistant. |
| [Omni](https://github.com/ArnavB11/recommender-systems) | Re-ranks movie recommendations to balance personalized novelty, serendipity, and fair exposure. |
| [Verifex](https://github.com/thanay2007/Verifex) | Highlights possible edits in PDFs and images, and checks uploaded copies against signed issuer records. |

The home page features the same 3D character on desktop and mobile, with scroll animation on desktop. The full project gallery lives at `/myworks`. The `/play` page has a chess demo and a portfolio Q&A assistant.

## Run locally

Use Node.js 22 and npm. From the project folder, run:

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). To enable the Q&A assistant, copy [`.env.example`](.env.example) to `.env.local`, set `GROQ_API_KEY`, and restart the server. The frontend and chess demo run without the key.

```sh
npm run build
npm run preview
```

## How it's built

- React, TypeScript, and Vite for the site, with React Router for navigation.
- Three.js, GSAP, and Lenis for the 3D scene and scroll animations.
- chess.js and the bundled RedoxChess worker for the chess demo.
- A server-side [chat endpoint](api/chat.js) calls Groq. The browser sends questions to `/api/chat`.

Most portfolio copy and project links live in [`src/config.ts`](src/config.ts). The skills cards are in [`TechStackNew.tsx`](src/components/TechStackNew.tsx).

## Deployment

[`vercel.json`](vercel.json) configures the Vite build and direct navigation to the gallery and play pages. Use `main` as the production branch. Set `GROQ_API_KEY` in Vercel's server-side environment variables to enable the hosted assistant.

## Credits and license

The 3D site is adapted from [Redoyanul Haque's portfolio template](https://github.com/red1-for-hek/portfolio-website). See the [MIT License](LICENSE).
