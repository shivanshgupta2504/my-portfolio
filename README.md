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
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run build      # production build
```

GitHub Actions runs the same three checks on every push to `main` and on every pull request. See `.github/workflows/ci.yml`.

## Where things live

| Path               | Contents                                                                 |
| ------------------ | ------------------------------------------------------------------------ |
| `lib/site-data.ts` | All the text on the home page: experience, skills, certifications, links |
| `components/`      | One file per page section, plus shared pieces like the header and footer |
| `app/`             | Pages, the root layout and the site icon                                 |
| `app/globals.css`  | Colors, fonts and animations                                             |

## License

No license. The code and writing are © Shivansh Gupta, all rights reserved.
