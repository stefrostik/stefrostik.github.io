# App pages

Static pages for all apps: help, privacy policy and terms. No build step, no cookies, no trackers, nothing loaded from other sites.

- `index.html`, `uk/index.html`: list of all apps
- `<app-folder>/`: one folder per app with `index`, `support`, `privacy`, `terms`, and the same pages in `uk/`
- `style.css`: shared look
- `404.html`: shown for a wrong address
- `.nojekyll`: tells GitHub Pages to publish the files as they are

## Add an app

1. Copy an app folder and rename it. Keep the name forever: released apps link to it.
2. Replace the texts, pictures and icon, also in `uk/`. Write the privacy policy for what the new app really does.
3. Copy the `<article class="app">` block in both start pages and change it.

## After an app is released

Replace the "Coming soon" line on its page and on both start pages with a link to the App Store.
