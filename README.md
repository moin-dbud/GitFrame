<div align="center">
  <img src="[./public/gitframe.png](https://git-frame.vercel.app/gitframe-32.webp)" alt="GitFrame Logo" width="72" height="72" />
  <h1>GitFrame</h1>
  <p><strong>Self-hosted GitHub profile SVG studio.</strong></p>
  <p>Configure in the browser. Export a Python + GitHub Actions bundle. Own your profile card.</p>

  <p>
    <a href="https://github.com/moin-dbud/GitFrame/stargazers">
      <img src="https://img.shields.io/github/stars/moin-dbud/GitFrame?style=flat-square&color=0044FF&labelColor=0E1015" alt="GitHub Stars" />
    </a>
    <a href="https://github.com/moin-dbud/GitFrame/network/members">
      <img src="https://img.shields.io/github/forks/moin-dbud/GitFrame?style=flat-square&color=059669&labelColor=0E1015" alt="GitHub Forks" />
    </a>
    <a href="https://github.com/moin-dbud/GitFrame/issues">
      <img src="https://img.shields.io/github/issues/moin-dbud/GitFrame?style=flat-square&color=0E1015&labelColor=0E1015" alt="GitHub Issues" />
    </a>
    <img src="https://img.shields.io/badge/React-19-0044FF?style=flat-square&labelColor=0E1015" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-6.0-0044FF?style=flat-square&labelColor=0E1015" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Python-3.11_(Bundle)-059669?style=flat-square&labelColor=0E1015" alt="Python 3.11 Bundle" />
  </p>

  <p>
    <a href="#overview">Overview</a> •
    <a href="#features">Features</a> •
    <a href="#preview">Preview</a> •
    <a href="#how-it-works">How It Works</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#configuration-guide">Configuration</a> •
    <a href="#using-the-generated-project">Deploy</a>
  </p>
</div>

---

## Overview

**GitFrame** is a client-side web studio and self-hosted generator for GitHub profile `README.md` cards.

Instead of pointing your profile `README.md` at a shared third-party SVG proxy that can go down, hit rate limits, or go stale, GitFrame lets you configure your profile in the browser, preview live GitHub telemetry in real time, and export a self-contained **Python + GitHub Actions** archive (`gitframe-profile.zip`).

Once extracted into your `<username>/<username>` profile repository, a daily GitHub Actions workflow (`17 5 * * *` UTC) fetches your live stats via the GitHub GraphQL API, renders a single self-contained SVG (`bento.svg`) with native SMIL animations and a base64-embedded portrait, and commits updates directly to your repository.

- **Zero backend:** The web studio runs 100% in the browser with client-side ZIP generation via JSZip.
- **No third-party runtime dependency:** Your final `bento.svg` is rendered and hosted inside your own GitHub repository.
- **GitHub-sanitizer safe:** Uses native SVG/SMIL `<animate>` and `<animateTransform>` elements rather than `<script>` tags.

---

## Features

### Studio & Live Preview
- **Interactive 6-Field Builder (`#builder`):** Guided configuration for full name, GitHub username, X (Twitter) handle, LinkedIn slug, personal website URL, and portrait image URL with real-time validation and progress tracking.
- **Live GitHub Telemetry Lookup:** Entering a GitHub username fetches public profile data, repository stars, non-fork repo counts, merged PRs, commit counts, 52-week contribution heatmap, and active/longest streaks directly in the browser.
- **Real-Time Bento Preview:** Interactive Obsidian studio canvas (`PreviewCanvas`) displaying your greeting tile, portrait, social cards, website, activity bars, stats, and contribution heatmap as you type.
- **Built-in Documentation (`#docs`):** Self-hosted deployment reference with copyable `config.json`, folder structure, and `README.md` marker snippets.

### Export & Self-Hosted Automation
- **Client-Side ZIP Export:** Compiles your normalized inputs into `config.json` and packages the complete Python + GitHub Actions template into `gitframe-profile.zip`.
- **GraphQL Telemetry Collector (`fetch_stats.py`):** Queries GitHub's GraphQL API for profile metadata, repository stars, pull requests, commit contributions, and full contribution calendar streaks.
- **SMIL Vector Renderer (`render_svg.py`):** Generates a `900×1100` SVG with diagonal brand gradients, clipped glow blobs, and native SMIL motion (heatmap sweep, sparkline draw, growing activity bars, and pulsing streak metrics).
- **Base64 Portrait Embedding:** Downloads `photo_url` at build time and embeds the image bytes directly inside `bento.svg`, falling back to `photo_path` (`assets/photo.webp`) if unreachable.
- **Non-Destructive README Splicing (`generate_bento.py`):** Updates only the block between `<!--BENTO:START-->` and `<!--BENTO:END-->` in `README.md`, preserving any custom Markdown below it.

---

## Preview

<div align="center">
  <img src="./public/og-image.png" alt="GitFrame Studio Overview" width="100%" />
  <br />
  <sub>GitFrame Studio — Landing overview and interactive Bento frame showcase</sub>
</div>

<br />

<div align="center">
  <img src="./src/assets/gitframe-template/bento.svg" alt="Generated GitFrame Bento SVG Output" width="760" />
  <br />
  <sub>Sample <code>bento.svg</code> output generated by <code>scripts/render_svg.py</code></sub>
</div>

---

## How It Works

```mermaid
flowchart LR
    A["1. Configure Profile<br/>(#builder UI)"] --> B["2. Fetch Live Telemetry<br/>(Public GitHub REST + Contrib API)"]
    B --> C["3. Preview Bento Frame<br/>(Real-time Browser Canvas)"]
    C --> D["4. Export Bundle<br/>(gitframe-profile.zip via JSZip)"]
    D --> E["5. Push to Profile Repo<br/>(&lt;user&gt;/&lt;user&gt;)"]
    E --> F["6. Daily Actions Cron<br/>(17 5 * * * UTC -> bento.svg)"]
```

1. **Configure in browser:** Fill out the 6 required fields in the Builder (`#builder`).
2. **Verify live metrics:** GitFrame queries public GitHub endpoints to populate your preview.
3. **Export archive:** Click **Generate GitFrame** to download `gitframe-profile.zip`.
4. **Deploy to GitHub:** Extract the archive into your `<username>/<username>` repository, enable Actions write permissions, and run the workflow.

---

## Tech Stack

| Category | Technologies |
|---|---|
| **Frontend Framework** | React 19, React DOM 19 |
| **Language & Build** | TypeScript 6.0, Vite 8 (`@vitejs/plugin-react`) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Motion & Scroll** | GSAP (`ScrollTrigger`), Framer Motion, Lenis |
| **Icons** | Lucide React |
| **Client-Side Packaging** | JSZip |
| **Generated Bundle Runtime** | Python 3.11, `requests>=2.31.0`, GitHub Actions (`ubuntu-latest`) |
| **APIs (Browser Preview)** | GitHub REST & Search APIs, `github-contributions-api.jogruber.de` |
| **APIs (Generated Bundle)** | GitHub GraphQL API (`https://api.github.com/graphql`) |

---

## Getting Started

### Prerequisites

- **Node.js** (modern LTS version compatible with Vite 8 and React 19)
- **npm**
- **Python 3.11+** *(only required if you want to test the generated Python scripts locally)*

### Local Setup

```bash
git clone https://github.com/moin-dbud/GitFrame.git
cd GitFrame
npm install
npm run dev
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Type-checks with `tsc -b` and builds production assets into `dist/` |
| `npm run lint` | Runs `oxlint` across the codebase |
| `npm run preview` | Serves the production build locally via `vite preview` |

---

## Environment Variables and GitHub Token

### 1. Web Studio (Browser)

The GitFrame web application **does not require any `.env` file, backend server, or GitHub Personal Access Token**.

When you type a GitHub username in the Builder, `src/services/github/githubService.ts` makes unauthenticated requests directly from your browser to:
- `https://api.github.com/users/:username`
- `https://api.github.com/users/:username/repos?per_page=100&sort=pushed`
- `https://api.github.com/search/issues?q=author::username+type:pr+is:merged&per_page=1`
- `https://api.github.com/search/commits?q=author::username`
- `https://github-contributions-api.jogruber.de/v4/:username?y=last`

Because these browser requests are unauthenticated, they only read public data and are subject to GitHub's unauthenticated IP rate limits.

### 2. Generated Bundle (GitHub Actions / Local Python)

The Python collector (`scripts/fetch_stats.py`) inside the exported ZIP reads a token from `GH_TOKEN` or `GITHUB_TOKEN`:

```yaml
env:
  GH_TOKEN: ${{ secrets.BENTO_TOKEN || secrets.GITHUB_TOKEN }}
```

- **`GITHUB_TOKEN` (Default, no setup required):** GitHub Actions automatically provides `GITHUB_TOKEN`, which works out-of-the-box for all **public** GitHub stats.
- **`BENTO_TOKEN` (Optional, for private contributions):** If you want private repository contributions included in your card, create a GitHub Personal Access Token with `read:user` and `repo` scopes and save it as a repository secret named `BENTO_TOKEN` under **Settings → Secrets and variables → Actions**.

> **Security note:** Never commit a Personal Access Token into `config.json` or any tracked file in a public repository. Always store it as a GitHub Actions repository secret (`BENTO_TOKEN`) or pass it via an untracked local environment variable (`GH_TOKEN`).

---

## Configuration Guide

The Builder generates `config.json` automatically via `buildGitFrameConfig()` in `src/utils/generateGitFrameZip.ts`. All 6 Builder fields are required before exporting, and social handles / website URLs are normalized automatically.

### Verified `config.json` Schema

| Property | Type | Required | Default / Behavior |
|---|---|---|---|
| `github_login` | `string` | Yes | Trimmed GitHub username from Builder |
| `display_name` | `string` | Yes | Trimmed full name from Builder |
| `tagline` | `string` | No (generated) | `"tagline"` (editable in `config.json` after export) |
| `tags` | `string[]` | No (generated) | `["Developer", "Problem Solver", "Lifelong Learner"]` (up to 3 pills) |
| `photo_url` | `string` | Yes | Direct public URL to JPEG/PNG/WebP portrait |
| `photo_path` | `string` | No (generated) | `"assets/photo.webp"` (fallback if `photo_url` is empty or unreachable) |
| `links.twitter` | `{ handle, url }` | Yes | Normalized handle + `https://x.com/<handle>` |
| `links.linkedin` | `{ handle, url }` | Yes | Normalized slug + `https://linkedin.com/in/<slug>` |
| `links.website` | `{ label, url }` | Yes | Extracted hostname label + normalized `https://` URL |
| `output_svg_path` | `string` | No (generated) | `"bento.svg"` |
| `readme_path` | `string` | No (generated) | `"README.md"` |

### Example `config.json`

```json
{
  "github_login": "moin-dbud",
  "display_name": "Moin Sheikh",
  "tagline": "tagline",
  "tags": ["Developer", "Problem Solver", "Lifelong Learner"],
  "photo_url": "https://example.com/avatar.jpg",
  "photo_path": "assets/photo.webp",
  "links": {
    "twitter": {
      "handle": "Moin_Sheikh09",
      "url": "https://x.com/Moin_Sheikh09"
    },
    "linkedin": {
      "handle": "moin-sheikh",
      "url": "https://linkedin.com/in/moin-sheikh"
    },
    "website": {
      "label": "moinsheikh.in",
      "url": "https://moinsheikh.in"
    }
  },
  "output_svg_path": "bento.svg",
  "readme_path": "README.md"
}
```

---

## Generated Project Structure

Exporting from the Builder downloads `gitframe-profile.zip`, compiled from `src/assets/gitframe-template/` with your generated `config.json`:

```text
gitframe-profile.zip
├── .github/
│   └── workflows/
│       └── update-readme.yml   # Daily cron (17 5 * * * UTC), push & manual triggers
├── scripts/
│   ├── fetch_stats.py          # GitHub GraphQL telemetry & streak calculator
│   ├── generate_bento.py       # Orchestrator: fetch -> render -> splice README.md
│   ├── render_svg.py           # 900x1100 SMIL SVG renderer + base64 photo embedder
│   └── requirements.txt        # Python dependency (requests>=2.31.0)
├── bento.svg                   # Initial SVG card output
├── config.json                 # Compiled profile configuration
├── README.md                   # Contains <!--BENTO:START--> and <!--BENTO:END--> markers
└── SETUP.md                    # Self-hosted setup and troubleshooting notes
```

> **Portrait fallback note:** `config.json` sets `"photo_path": "assets/photo.webp"` as a local fallback. If your `photo_url` may be unreachable or you prefer a local image, create an `assets/` folder in your profile repository and place your portrait image there.

---

## Using the Generated Project

1. **Extract the archive** into the root of your GitHub profile repository (`<username>/<username>`), preserving the `.github/` and `scripts/` directory structure, and push to `main`.
2. **Enable Actions write permissions:** In your profile repository, go to **Settings → Actions → General → Workflow permissions** and select **Read and write permissions**. *(Even though `update-readme.yml` declares `permissions: contents: write`, the repository-level toggle must allow it or `git push` will fail.)*
3. *(Optional)* **Add `BENTO_TOKEN`:** To include private repository contributions, add a PAT (`read:user`, `repo`) as a repository secret named `BENTO_TOKEN`.
4. **Trigger your first run:** Open the **Actions** tab, select **Update Bento README**, and click **Run workflow**. Subsequent updates run daily at `17 5 * * *` UTC (and on pushes to `config.json`, `assets/**`, or `scripts/**`), committing only when `bento.svg` or `README.md` changes.

### Running the Generator Locally

If you want to test SVG generation locally before pushing:

```bash
pip install -r scripts/requirements.txt
GH_TOKEN=your_github_token python scripts/generate_bento.py
```

On Windows PowerShell:

```powershell
pip install -r scripts/requirements.txt
$env:GH_TOKEN="your_github_token"; python scripts/generate_bento.py
```

### README Markers

`scripts/generate_bento.py` only replaces the content between these markers in `README.md`:

```markdown
<!--BENTO:START-->
![bento](bento.svg)
<!--BENTO:END-->
```

Anything you write outside those markers is preserved across daily updates.

---

## Project Architecture

```text
src/
├── App.tsx                         # Route resolution (/, #builder, #docs, 404), lazy pages, Lenis + IntroLoader
├── pages/
│   ├── Home.tsx                    # Landing page with IntersectionObserver-deferred sections
│   ├── Builder.tsx                 # 6-field configuration workbench & validation
│   ├── Docs.tsx                    # Self-hosted deployment documentation
│   └── NotFound.tsx                # 404 fallback route
├── components/
│   ├── Hero.tsx                    # Above-the-fold editorial hero & interactive Bento silhouette preview
│   ├── DiagnosticContrast.tsx      # Fragile third-party proxy vs self-hosted comparison
│   ├── PipelineInspector.tsx       # Interactive 4-stage pipeline code explorer
│   ├── FrameAnatomy.tsx            # Interactive tile-by-tile SVG anatomy inspector
│   ├── EditorialSection.tsx        # Archive manifest ledger
│   ├── FinalCTA.tsx                # Bottom conversion section
│   ├── Navbar.tsx / Footer.tsx     # Global navigation and footer
│   ├── ui/                         # IntroLoader & GitFrameLoader
│   └── builder/                    # PreviewCanvas, ProfilePreview, card tiles, GenerationSuccessModal
├── services/github/
│   └── githubService.ts            # Unauthenticated GitHub REST + contributions API client
├── utils/
│   ├── generateGitFrameZip.ts      # Config normalization & client-side JSZip bundler
│   └── deferIdle.ts                # requestIdleCallback helper for below-the-fold GSAP triggers
├── hooks/
│   └── useLenis.ts                 # Smooth scroll synced to GSAP ticker (skipped on coarse pointers)
├── types/                          # TypeScript interfaces for Builder & GitHub metrics
└── assets/gitframe-template/       # Complete Python + Actions template bundled into ZIP exports
```

---

## Development Guide

- **Routing:** Client-side route state in `src/App.tsx` resolves `/`, `#builder` (`/builder`), `#docs` (`/docs`), and falls back to `NotFound`.
- **Linting & Type Checking:** Run `npm run lint` (`oxlint`, configured in `.oxlintrc.json`) and `npm run build` (`tsc -b && vite build`) before opening a pull request.
- **Chunk Splitting:** `vite.config.ts` splits `gsap`, `framer-motion`, `lucide-react`, `jszip`, `lenis`, and `react` into separate vendor chunks (`rolldownOptions.manualChunks`).
- **No automated test suite:** There is currently no `test` script configured in `package.json`. Verify changes with `npm run lint`, `npm run build`, and manual inspection via `npm run dev` or `npm run preview`.

---

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-feature`).
3. Install dependencies (`npm install`) and make focused changes following existing conventions.
4. Verify with `npm run lint` and `npm run build`.
5. Commit your changes and open a pull request with a clear summary.

---

## Known Limitations

- **Unauthenticated Browser Rate Limits:** Because the Builder queries GitHub's REST and Search APIs without authentication, rapid lookups from the same IP can hit GitHub's unauthenticated rate limit (`403` error).
- **Private Contributions Require `BENTO_TOKEN`:** The Builder preview only displays public GitHub activity; private contribution counts only appear in the generated `bento.svg` if you configure a `BENTO_TOKEN` secret in your profile repository.
- **SVG Links on GitHub:** GitHub's Markdown sanitizer strips `<script>` tags and does not make individual regions inside an `<img>`-embedded SVG clickable.
- **Static Image Viewers & SMIL:** Some local SVG viewers do not execute SMIL `<animate>` elements and may render pre-animation frames; GitHub's browser rendering executes SMIL animations as intended.
- **No Test Suite:** Automated unit/integration test scripts are not currently configured in `package.json`.

---

## Security

- **Never commit tokens:** Do not place Personal Access Tokens inside `config.json` or commit them to a repository. Use GitHub Actions repository secrets (`BENTO_TOKEN`) for automated runs.
- **Reporting issues:** No dedicated `SECURITY.md` policy is currently present in the repository. Please report bugs or security concerns through [GitHub Issues](https://github.com/moin-dbud/GitFrame/issues).

---

## License

No `LICENSE` file is currently present in this repository, and `package.json` specifies `"private": true` without a license field. Therefore, no explicit open-source license is currently specified for this codebase.

---

## Acknowledgements

- [React](https://react.dev/), [Vite](https://vite.dev/), and [Tailwind CSS](https://tailwindcss.com/)
- [GSAP](https://gsap.com/), [Framer Motion](https://www.framer.com/motion/), and [Lenis](https://lenis.darkroom.engineering/)
- [JSZip](https://stuk.github.io/jszip/) and [Lucide](https://lucide.dev/)
- [GitHub Contributions API](https://github-contributions-api.jogruber.de/) for public browser-side contribution calendar lookups

---

## Author

**Moin Sheikh** — [@moin-dbud](https://github.com/moin-dbud)

---

<div align="center">
  <strong>GitFrame.</strong> Self-hosted, daily-committed, zero third-party runtime.<br />
  <a href="https://github.com/moin-dbud/GitFrame">Repository</a> •
  <a href="https://github.com/moin-dbud/GitFrame/issues">Issues</a>
</div>
