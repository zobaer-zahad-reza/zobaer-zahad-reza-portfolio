# Zobaer Zahad Reza: Portfolio (MERN, frontend first)

```
zobaer-portfolio/
  client/   React 18 + Vite + Tailwind CSS + Framer Motion  (ready)
  server/   Express + MongoDB                                (add later)
```

## Run it
```bash
cd client
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in client/dist
```

## Change your content
Everything (text, projects, jobs, life story, skills) lives in **`client/src/data/me.js`**.
The CV and magazine PDFs are generated from that same file, so they update automatically.

- Your photo: put it in `client/public/me.jpg` and replace the "ZR" block in `src/sections/Hero.jsx` if you want it shown.
- Deshlink logo: add the file to `client/src/assets` and use it in `src/companies/Deshlink.jsx`.
- Colours: CSS variables at the top of `client/src/index.css`.

## How the special effects work
| Effect | File |
| --- | --- |
| Menu that pushes the whole page to the left | `src/App.jsx`, `src/components/Menu.jsx`, `MenuButton.jsx` |
| Robot hand that follows the cursor | `src/components/HandCursor.jsx`, `RobotHand.jsx` |
| Big hero hand that points at your cursor | `src/sections/Hero.jsx` |
| Company slides up over the previous one | `src/sections/Companies.jsx` |
| Word-by-word reading reveal | `Words` in `src/components/Reveal.jsx` |
| Glowing scroll line on the left | `src/components/ProgressLine.jsx` |

The site scrolls inside one container (`#page`) instead of the window. That is what lets the whole page shrink and slide when the menu opens.

## Deploy
Upload `client/dist` to Netlify, Vercel or any static host. Downloads (CV and magazine) work for every visitor there.
