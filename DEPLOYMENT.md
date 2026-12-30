# Publish Bleach Realm Atlas

[Live atlas](https://fictionalrealms.github.io/bleach-atlas/) · [Project guide](README.md) · [Sources and credits](SOURCES.md)

The atlas runs as a static website. The `main` branch keeps the website in `public/`. The `gh-pages` branch has the same files at its root, ready to serve. Keep the bundled font and Three.js licenses with the site.

## GitHub Pages without a terminal

1. [Fork the atlas](https://github.com/FictionalRealms/bleach-atlas/fork). Choose your account, **uncheck “Copy the main branch only”** to include `gh-pages`, then choose **Create fork**.
2. In **your fork**, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose **gh-pages** and **/ (root)**, then click **Save**. This publishes a public website.
4. Once the deployment finishes, click **Visit site** on the Pages screen. With the default repository name, the address is `https://YOUR-USERNAME.github.io/bleach-atlas/`.

**Check the result.** Open **Human World**, select **Urahara Shop** and enter the study chamber. Append `#/human` to your site URL to test a direct link to Karakura Town. Use a browser with WebGL 2 enabled.

## Another static host

Connect your fork’s `main` branch and set the publish directory to **`public`**. Leave the build command empty. For a manual upload, copy everything inside `public/` so `index.html`, `app/`, `art/`, `data/`, `vendor/` and `fonts/` are at the site root. Preserve file names and subfolders. The public site requires no Node.js process, database or API keys.

## Preview and publish edits

Use the **Code** button on your fork to clone it with Git. Run these commands from the repository root on `main` with Node.js 20 or newer and npm. The runtime and local tests work without installing packages.

```sh
npm test
npm start
```

Open the URL printed in the terminal, normally [the local atlas](http://127.0.0.1:4173/). Press Ctrl+C to stop the server. Edit files in `public/` directly and refresh the preview to see changes.

Review and commit your edits on `main`. With `origin` pointing to your fork, run both commands to update GitHub Pages.

```sh
git push origin main
git subtree push --prefix public origin gh-pages
```

The second command publishes only committed site files. If your fork only has `main`, run the second command to create `gh-pages` before selecting it in Settings. It requires Git with `git subtree` available.

## Troubleshooting

- **404 or a README instead of the map** — Check that Pages uses `gh-pages` and `/ (root)`. Look in **Actions** for the latest Pages deployment.
- **Blank map** — Use the HTTP preview or the HTTPS site. Opening `index.html` directly can block JavaScript modules. Check that `app/main.js` and `art/worker.js` load under the site URL.
- **Map works but a clip does not** — Scenes load from YouTube on demand. Check the connection and try **Watch on YouTube**. Availability can vary by region.

[GitHub’s fork instructions](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo) · [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
