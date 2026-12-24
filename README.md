# Utkrist Shrestha — Portfolio

A personal portfolio built with React, showcasing my experience, education,
certifications, and projects in AI engineering, machine learning, and full-stack
development. The site includes light and dark themes, animated backgrounds, and
section navigation.

**Website:** https://utkriststha.me/

## Tech stack

- React 18 and Create React App (`react-scripts`)
- CSS for styling and animations
- `react-scroll` for section navigation
- `use-local-storage` for saving the theme preference
- GitHub Actions and GitHub Pages for deployment

## Run locally

Use Node.js 22 and npm to match the deployment workflow.

```sh
git clone https://github.com/utkriststha/portfolio.git
cd portfolio
npm ci --legacy-peer-deps
npm start
```

Open http://localhost:3000. The development server reloads when source files change.

The `--legacy-peer-deps` flag is required because some animation dependencies
declare peer dependencies on older React versions.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Start the local development server. |
| `npm run build` | Generate the production site in `build/`. |
| `npm test` | Start the test runner in watch mode. |

To build locally with the same asset path used by GitHub Pages:

```sh
PUBLIC_URL=https://utkriststha.me/ npm run build
```

## Updating content

Most content lives in `src/component/`. Each section has its own component and
stylesheet.

| Content | Location |
| --- | --- |
| Introduction and contact links | `src/component/intro/intro.js` |
| Biography | `src/component/about/about.js` |
| Work experience | `src/component/experience/experience.json` |
| Education | `src/component/education/education.js` |
| Certifications | `src/component/certifications/certifications.json` |
| Projects | `src/component/myProjects/projects.json` |
| Static assets and certification badges | `public/` |

`src/App.js` assembles the page sections and manages the theme. Shared styles live
in `src/App.css` and `src/index.css`.

## Deployment

The [deployment workflow](.github/workflows/deploy.yml) runs whenever a commit is
pushed to `master`. It installs dependencies, builds the app for
`https://utkriststha.me/`, and publishes `build/` to the `gh-pages` branch.
The `public/CNAME` file is copied into the build to preserve the custom domain
on each deployment.

After the first successful workflow run, configure the repository:

1. Open **Settings → Pages**.
2. Set **Source** to **Deploy from a branch**.
3. Select **gh-pages** and **/ (root)**, then save.
4. Set **Custom domain** to `utkriststha.me`.
5. Configure the domain's DNS for GitHub Pages using GitHub's
   [custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
6. Enable **Enforce HTTPS** once GitHub has provisioned the certificate.

The workflow uses the built-in `GITHUB_TOKEN`; no additional secret is needed.
You can monitor builds and deployments in the repository's **Actions** tab.
