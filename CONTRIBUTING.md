# Contributing to GitFrame

Thank you for helping improve GitFrame.

## Before You Start

- Check existing issues and pull requests before opening work.
- Keep changes focused and preserve the existing visual design system.
- Do not commit tokens, credentials, generated local data, or secrets.

## Local Setup

```bash
npm install
npm run dev
```

## Validation

Run both checks before opening a pull request:

```bash
npm run lint
npm run build
```

For builder changes, manually verify the GitHub lookup, validation states, preview, and ZIP download. For template changes, test the Python scripts locally when practical.

## Pull Requests

- Describe the problem and the focused change.
- Include screenshots or a short recording for UI changes.
- Note any manual or automated tests performed.
- Do not include unrelated formatting or dependency updates.
