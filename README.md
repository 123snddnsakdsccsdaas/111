# GitHub Pages Setup

This is a static site and can be published directly to GitHub Pages.

## Steps

1. Create a GitHub repository and push this project to it.
2. Open the repository Settings and go to Pages.
3. Set Source to GitHub Actions.
4. Push to the `main` branch and the workflow will deploy automatically.
5. After deployment, GitHub will provide a public URL in the format `https://<username>.github.io/<repo-name>/`.

## Notes

- If your default branch is not `main`, change the branch name in [`.github/workflows/pages.yml`](.github/workflows/pages.yml).
- The site is fully static and does not require extra dependencies.