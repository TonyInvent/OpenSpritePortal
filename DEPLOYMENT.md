# GitHub Pages deployment

The local preview uses the project-site prefix `/open_sprite_docs/`. The workflow sets the site URL and prefix from the GitHub repository owner and name and builds both locales.

After approval to publish:

1. Create the dedicated public repository `open_sprite_docs` and upload this source tree, including the lockfile and workflow.
2. In Settings → Pages, choose GitHub Actions as the source.
3. Add repository variable `PUBLISH_PAGES=true` in Settings → Secrets and variables → Actions.
4. Run the Documentation workflow from `main`, or push a subsequent change to `main`.
5. Check the deployment URL returned by the GitHub Pages environment.

Pull requests run verification and never deploy. Main builds can run with publication disabled by leaving the variable unset. For a custom domain, update the workflow URL and base path together. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
