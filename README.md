# Niwcast website

The website of Niwcast, a keyboard launcher for Windows, served by GitHub Pages from the root of `main`.

Plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to see it.

- Mark a feature as working only once it has passed in the real app on a Windows PC.
- The layout is modelled on [tinycast.dev](https://tinycast.dev). The code and words are Niwcast's own.
- The menu and footer are repeated in `index.html`, `docs.html`, `roadmap.html` and `changelog.html`. Change all four together.
- When a feature passes its test, move it in `roadmap.html` and add it to `docs.html` and `changelog.html`.
- `site.js` shows the app's star count in the menu and runs the theme buttons.
- After a change to `style.css`, `app.js` or `site.js`, raise the `?v=` number in all four pages, so browsers load the new file.
- Licensed under [AGPL-3.0](LICENSE), like Niwcast itself.

If you like Niwcast, you can [sponsor its development](https://github.com/sponsors/RMoura98).
