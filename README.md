# TaskFlow — Week 14 mini project

A typed Next.js 16 app built for **Week 14 (Next.js Data & Deployment)** of the frontend roadmap.

It brings together the task tracker from Weeks 10–12 (now running on the Week 12 Redux Toolkit store) and the Week 13–14 Next.js topics: typed data fetching, layouts, and image and font optimisation.

**Week 14 checklist:** deploy the typed mini project to Vercel; the live URL loads with optimised images and fonts and no visible layout shift. Tested locally: layout shift (CLS) = 0, no horizontal scroll at 375px, no console errors.

## Pages

| Route | What it shows | Concept practised |
| --- | --- | --- |
| `/` | Home page with hero image | `next/image` (`preload`, blur placeholder), `next/font` |
| `/tasks` | Task tracker: add, tick, delete, filter, clear completed | Redux Toolkit slice, typed hooks, memoised selectors |
| `/posts` | 20 posts from JSONPlaceholder | Server Component fetch, `"use cache"` + `cacheLife`, `loading.tsx`, `error.tsx` |
| `/posts/[id]` | A single post | Dynamic route, `generateStaticParams`, `generateMetadata`, `<Suspense>`, `notFound()` |

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands:

```bash
npm run lint    # ESLint
npm run build   # production build (also type-checks)
npm start       # run the production build
```

## Deploy to Vercel

1. Create a new GitHub repository (e.g. `taskflow`) and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Week 14: TaskFlow Next.js mini project"
   git branch -M main
   git remote add origin https://github.com/jerryoladiti08-droid/taskflow.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, sign in with GitHub, and import the `taskflow` repo.
3. Leave every setting as the default (Vercel detects Next.js) and click **Deploy**.
4. Copy the live URL into the Training & Project Delivery Report.

No environment variables are needed. `POSTS_API_URL` is optional and only used to point the posts pages at a different API (for example a local mock while testing).

## Folder structure

```
src/
├─ app/
│  ├─ layout.tsx          Root layout: font, metadata, Redux provider, navbar, footer
│  ├─ StoreProvider.tsx   Creates one Redux store per browser tab
│  ├─ page.tsx            Home
│  ├─ not-found.tsx       404 page
│  ├─ tasks/page.tsx      Tasks page (Server Component wrapping the client TaskBoard)
│  └─ posts/
│     ├─ page.tsx         Posts list
│     ├─ loading.tsx      Skeleton shown while posts load
│     ├─ error.tsx        Error screen with a "Try again" (retry) button
│     └─ [id]/page.tsx    Single post
├─ components/
│  ├─ Navbar.tsx          Highlights the active link with usePathname
│  └─ tasks/              TaskBoard (form, filters, list) and TaskItem
├─ lib/
│  ├─ store.ts            configureStore + RootState / AppDispatch types
│  ├─ hooks.ts            Typed useAppDispatch / useAppSelector
│  ├─ posts.ts            Cached, typed data-fetching functions
│  └─ features/tasks/tasksSlice.ts   Task slice, actions and selectors
├─ types/post.ts          The Post interface
├─ assets/hero.png        Hero image (static import)
└─ fonts/                 Manrope variable font (self-hosted)
```

## Key decisions and why

- **Redux store in the root layout.** Tasks stay in memory when you move between pages. A store inside `/tasks` would reset every time you left it.
- **`makeStore()` instead of one exported store.** On the server, a single shared store could leak one visitor's data to another. A function gives each tab its own store.
- **Reducers combined at module level.** Redux calls `Math.random()` while combining reducers, and Next.js 16 rejects random values during prerendering. Combining them once when the file loads avoids that build error.
- **Fixed ids for the starter tasks.** Random ids would differ between the server render and the browser render and cause a hydration error. New tasks get random ids from `nanoid` safely because they're only created on click.
- **`"use cache"` + `cacheLife("hours")` for posts.** This is the Next.js 16 caching model (Cache Components, on by default in new apps). The course's `noStore` and `fetch` cache options belong to the older model.
- **`params` awaited inside `<Suspense>` on `/posts/[id]`.** Posts 1–5 are prerendered at build time. Other ids show a loading shell instantly and are cached after their first visit.
- **Local Manrope font via `next/font/local`.** The font is self-hosted with the app, so there's no request to Google and no text jump when it loads.
- **Static image import with `preload`.** Next.js reads the image's width and height at build time so the space is reserved, and `preload` fetches the main above-the-fold image first. (`priority` was renamed to `preload` in Next.js 16.)

## Known limitations

- Tasks are kept in memory only, so they reset on a full page refresh. Week 11's localStorage hook could be added to persist them.
- A missing post (e.g. `/posts/999`) shows the not-found page, but because it renders inside a streaming Suspense boundary the HTTP status is 200, not 404.
