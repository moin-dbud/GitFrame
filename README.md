# GitFrame

GitFrame is a browser-based tool for building a polished GitHub profile card preview and downloading the generated project archive from the same interface.

## Overview

GitFrame is a front-end project for creating a dynamic, visually rich GitHub profile card. The app guides a user through a short configuration flow, fetches public GitHub profile and contribution data, and renders a live preview of a profile card that includes profile information, social links, website details, stats, and a contribution graph.

This repository is the actual implementation of that builder experience. It contains the React + TypeScript app used to capture profile details, fetch GitHub metrics, and preview the result in the browser. The project currently focuses on the builder interface and live rendering experience rather than a full generated repository scaffolding package with its own automation scripts.

## Features

- Guided multi-step profile configuration flow
- GitHub username input with automatic public profile and metrics lookup
- Live preview of the generated profile card
- Social profile fields for X and LinkedIn
- Website URL field
- Profile image URL support
- Contribution graph visualization
- GitHub stats such as stars, followers, PR estimates, contribution totals, and streaks
- ZIP download of the generated project archive from the browser
- Static Vite-based frontend with no backend service required for the current implementation

## How It Works

The current repository implements the builder flow directly in the browser:

```text
User configuration
  ↓
GitFrame Builder UI
  ↓
Public GitHub data fetch
  ↓
Live profile preview rendering
  ↓
ZIP download of generated project archive
```

The core flow is implemented in:

- `src/pages/Builder.tsx` for the guided step flow
- `src/services/github/githubService.ts` for public GitHub data fetching
- `src/components/builder/ProfilePreview.tsx` for rendering the card layout
- `src/utils/generateGitFrameZip.ts` for generating the ZIP download

## Builder

The Builder experience is a six-step sequential flow implemented in the app:

1. Full name
2. GitHub username
3. X username
4. LinkedIn username
5. Website URL
6. Profile image URL

When the GitHub username is entered, the app calls the GitHub REST API to fetch the public profile and additional public repository metadata. It also attempts to pull contribution activity data from a public contributions endpoint for the contribution graph and streak summary.

The builder keeps the form state in `src/pages/Builder.tsx` and updates the preview canvas in real time. The preview includes:

- greeting card with the person's name
- avatar/image panel
- X and LinkedIn links
- website card
- GitHub username banner
- stat cards for stars, repositories, followers, visitors-like metrics, contribution totals, PR estimates, and streaks
- contribution heatmap grid

The app also includes a success modal that downloads a ZIP archive with the file name `gitframe-profile.zip`.

## Generated SVG / Preview

The current implementation renders the final profile as a browser-based card layout, not as a standalone generated SVG file in the repository itself. The preview is assembled from multiple reusable card components in `src/components/builder/`:

- `ProfileCardGreeting.tsx`
- `ProfileCardImage.tsx`
- `ProfileCardSocials.tsx`
- `ProfileCardActivity.tsx`
- `ProfileCardWebsite.tsx`
- `ProfileCardUsername.tsx`
- `ProfileCardStats.tsx`
- `ProfileCardContributionGraph.tsx`

The contribution graph uses GitHub-style heatmap coloring to represent GitHub activity levels across recent weeks. The UI is designed to feel like a rendered profile card ready for embedding in a README or similar hosted profile page.

## Automation and GitHub workflow

The repository currently contains the front-end builder and preview logic, but it does not include a checked-in `.github/workflows/` directory or a generated project template in the root. The landing-page copy references an automated workflow pattern that uses GitHub Actions and a token-based setup, but those workflow files are not present in this repository snapshot.

In other words:

- The builder itself runs in the browser.
- It fetches public GitHub data during the session.
- It downloads a ZIP archive from the client side.
- The actual repository in this checkout does not implement the full GitHub Actions pipeline described in the product marketing page.

This is an important distinction when using this codebase as the source of truth.

## Technology Stack

The project uses the following technologies that are actually present in the codebase:

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- JSZip
- Lucide React
- GitHub REST API (public endpoints)
- Public contribution data endpoint for activity graph data

## Project Structure

```text
.
├── .gitignore
├── .oxlintrc.json
├── dist/
├── index.html
├── node_modules/
├── package-lock.json
├── package.json
├── public/
│   ├── favicon.svg
│   ├── gitframe.png
│   └── icons.svg
├── src/
│   ├── App.tsx
│   ├── assets/
│   ├── components/
│   │   ├── AutomationSection.tsx
│   │   ├── ConceptSection.tsx
│   │   ├── ConfigSection.tsx
│   │   ├── EditorialSection.tsx
│   │   ├── FinalCTA.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroPipeline.tsx
│   │   ├── Navbar.tsx
│   │   ├── RepositorySection.tsx
│   │   ├── SetupJourney.tsx
│   │   └── builder/
│   │       ├── BuilderComplete.tsx
│   │       ├── BuilderProgress.tsx
│   │       ├── BuilderQuestion.tsx
│   │       ├── BuilderShell.tsx
│   │       ├── CelebrationAnimation.tsx
│   │       ├── GenerationSuccessModal.tsx
│   │       ├── PreviewCanvas.tsx
│   │       ├── PreviewToolbar.tsx
│   │       ├── ProfileCardActivity.tsx
│   │       ├── ProfileCardContributionGraph.tsx
│   │       ├── ProfileCardGreeting.tsx
│   │       ├── ProfileCardImage.tsx
│   │       ├── ProfileCardSocials.tsx
│   │       ├── ProfileCardStats.tsx
│   │       ├── ProfileCardUsername.tsx
│   │       ├── ProfileCardWebsite.tsx
│   │       └── ProfilePreview.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── pages/
│   │   ├── Builder.tsx
│   │   └── Home.tsx
│   ├── services/
│   │   └── github/
│   │       └── githubService.ts
│   ├── types/
│   │   ├── builder.ts
│   │   └── github.ts
│   └── utils/
│       └── generateGitFrameZip.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── README.md
└── package-lock.json
```

### Important directories

- `src/pages/` - app routes and page-level composition
- `src/components/` - landing-page sections and builder UI components
- `src/components/builder/` - the profile preview, step flow, and generation modal
- `src/services/github/` - GitHub API integration and contribution fetching
- `src/types/` - strongly typed data models for the builder and GitHub metrics
- `src/utils/` - ZIP generation logic used in the final downloadable archive
- `public/` - static browser assets such as `gitframe.png` and favicon

## Getting Started

### Prerequisites

Use a modern Node.js environment with npm. This project is a Vite-based frontend and is designed to run locally from the project root.

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Lint the project

```bash
npm run lint
```

The project has been verified to build successfully with `npm run build`, and the lint command runs with a single non-blocking React warning in `BuilderQuestion.tsx`.

## Configuration

This repo does not currently define application-level environment variables or required `.env` files.

The app does not require a backend or database. The builder fetches GitHub data directly from public endpoints in the browser:

- GitHub profile endpoint: `https://api.github.com/users/:username`
- GitHub repository metadata endpoint: `https://api.github.com/users/:username/repos`
- Contribution data endpoint: `https://github-contributions-api.jogruber.de/v4/:username?y=last`

The UI will gracefully handle missing or invalid usernames and rate-limit errors, as seen in `src/services/github/githubService.ts`.

## GitHub Setup

The repository itself does not currently include a GitHub Actions lifecycle or a required repository secret setup step. The landing-page copy references a workflow that would use a token such as `BENTO_TOKEN`, but that workflow file and secret setup are not present in this checkout.

If you use the builder locally, the current flow is:

1. Clone or download the project.
2. Run the app locally with `npm run dev`.
3. Fill out the builder form.
4. Download the generated ZIP archive from the success modal.
5. Add that archive contents to your GitHub repository or continue with your own separate setup flow outside this repo.

## Customization

The current implementation is primarily customized through the builder UI rather than a separate JSON config file.

Supported customization in the code today:

- full name
- GitHub username
- X username
- LinkedIn username
- website URL
- profile image URL
- optional GitHub metrics population based on the chosen public GitHub profile

The layout and styling are generated by React components and Tailwind classes, and the `ProfilePreview` is composed from the profile card subcomponents in `src/components/builder/`.

## Deployment

This repository is a Vite single-page application, so it can be deployed as a static site in any hosting environment that supports static frontend assets. There is no custom deployment configuration or hosting setup committed to this repo.

## Contributing

Contributions are welcome for improvements to the preview, builder, data fetching, or overall project experience.

1. Fork the repository.
2. Create a feature branch.
3. Install dependencies with `npm install`.
4. Make your changes locally.
5. Run `npm run build` and `npm run lint`.
6. Submit a pull request with a concise summary of the change.

## License

No license file is currently present in this repository, and no license declaration is included in the project metadata. This means no explicit license is currently specified for the code in this checkout.

## Created by

**Moin Sheikh**

GitFrame was created and developed by Moin Sheikh.
