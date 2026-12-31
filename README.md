# Shivansh Gupta: portfolio and blog

Source code for my personal site: projects, case studies and blog posts.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and React Three Fiber.

## Run it locally

Needs Node.js 26.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Checks

```bash
npm run check:content # project and blog file validation
npm run lint          # ESLint
npm run typecheck     # TypeScript
npm run build         # content check + production build
```

GitHub Actions runs the same four checks on every push to `main` and on every pull request. See `.github/workflows/ci.yml`.

## Where things live

| Path                | Contents                                                           |
| ------------------- | ------------------------------------------------------------------ |
| `content/projects/` | One MDX file per project: card metadata and case-study writing     |
| `content/blog/`     | One MDX file per article: publication metadata and article content |
| `public/projects/`  | Project screenshots, diagrams and animated GIFs                    |
| `public/blog/`      | Locally stored blog cover images                                   |
| `lib/projects.ts`   | Reads, validates and sorts project files                           |
| `lib/blog.ts`       | Reads, validates and sorts blog posts; calculates reading time    |
| `lib/site-data.ts`  | Home-page journey, skills, certifications and links               |
| `components/`       | Page sections and shared cards, lists, header and footer           |
| `app/`              | Pages, project and blog routes, root layout and site icon          |
| `app/globals.css`   | Colors, fonts, code highlighting, placeholders and animations     |

## License

No license. The code and writing are © Shivansh Gupta, all rights reserved.
