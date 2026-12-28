# Shivansh Gupta: portfolio and blog

Source code for my personal site: projects, case studies and blog posts.

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Run it locally

Needs Node.js 26.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Checks

```bash
npm run check:content # project file headers and work-project rules
npm run lint          # ESLint
npm run typecheck     # TypeScript
npm run build         # content check + production build
```

GitHub Actions runs the same four checks on every push to `main` and on every pull request. See `.github/workflows/ci.yml`.

## Where things live

| Path               | Contents                                                                 |
| ------------------ | ------------------------------------------------------------------------ |
| `content/projects/` | One MDX file per project: the card header and case-study writing              |
| `public/projects/`  | Project screenshots, diagrams and animated GIFs                              |
| `lib/projects.ts`   | Reads, validates and sorts project files                                    |
| `lib/site-data.ts`  | All the text on the home page: journey, skills, certifications and links    |
| `components/`       | Home sections and shared pieces such as project cards, header and footer    |
| `app/`              | Pages, project routes, the root layout and the site icon                    |
| `app/globals.css`   | Colors, fonts, project placeholders and animations                          |

## License

No license. The code and writing are © Shivansh Gupta, all rights reserved.
