<<<<<<< HEAD
# Portfolio-1
Mujtaba's portfolio, first edition.
=======
# Shivam Sharma — Portfolio

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Adding photos and links

All content lives in `src/lib/data.ts`.

| What | Put the file at | Then set in `data.ts` |
| --- | --- | --- |
| Your portrait | `public/me.jpg` | `profile.portrait: "/me.jpg"` |
| Assignify screenshot | `public/projects/assignify.jpg` | `image: "/projects/assignify.jpg"` |
| Wander AI screenshot | `public/projects/wander-ai.jpg` | `image: "/projects/wander-ai.jpg"` |
| Blogify screenshot | `public/projects/blogify.jpg` | `image: "/projects/blogify.jpg"` |
| Résumé PDF | `public/Shivam_Sharma_Resume.pdf` | `profile.resume: "/Shivam_Sharma_Resume.pdf"` |

Until a path is set, a hatched placeholder frame is shown.
For live sites, set each project's `live` (and optionally `repo`) to the URL —
the "Live site launching soon" pill becomes an "Open live site" button.

Screenshots look best at 16:10 (e.g. 1600×1000). Portrait at 4:5.
>>>>>>> 586a26c (first comment)
