# Thanay Bodda — 3D Portfolio

Personal portfolio of **Thanay Bodda** — AI undergraduate at SVNIT building
intelligent systems: recommender-systems research, AI platforms and full-stack web apps.

An interactive 3D / WebGL experience built with React, TypeScript, and Three.js.

**Sections:** Landing · About · What I Do · Tech Stack · Work · Career · Contact

## Tech Stack

- [React 18](https://react.dev/) + TypeScript + [Vite](https://vitejs.dev/)
- [Three.js](https://threejs.org/) / WebGL via `@react-three/fiber` + `drei`
- GSAP (ScrollTrigger) animations, Lenis smooth scrolling
- React Router

## Getting Started

```bash
npm install
npm run dev          # http://localhost:5173
```

```bash
npm run build        # production build to dist/
npm run preview      # serve the production build
```

For local chat, set `GROQ_API_KEY` in `.env.local`. For a Vercel deployment, set the same server-side environment variable in the project settings.

## Project Structure

```
src/
  components/     # page sections (Landing, About, Work, Contact, ...)
    Character/    # 3D character scene, loaders and animation utils
    styles/       # per-component CSS
  pages/          # standalone routes (MyWorks, Play)
  context/        # React contexts
  utils/          # helpers
  config.ts       # ← all portfolio content lives here
public/
  models/         # 3D character model (Draco-compressed)
  draco/          # Draco decoder (required by the model loader)
  images/         # project images
  video/          # background video
api/              # serverless endpoint for the chat feature
```

To update portfolio content (name, about, projects, experience, skills, socials),
edit [`src/config.ts`](src/config.ts).

## Credits

Built on the open-source [3D developer portfolio template](https://github.com/red1-for-hek/portfolio-website)
by Redoyanul Haque, used under the MIT License (see [LICENSE](LICENSE)).

## License

MIT — see [LICENSE](LICENSE).
