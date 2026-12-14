# CANDY.CSS

_Web 2.0 charm, modern CSS. Buttons you'll want to click._

- Just CSS, no JavaScript
- Light and dark mode built in
- Themeable with CSS custom properties
- A few kilobytes compressed

Docs and examples are at [candy.wavebeem.com](https://candy.wavebeem.com).

## Development

To run the docs site locally:

```
$ npm install
$ npm run dev
```

Edit the Sass files in `src/`.

## Publishing

To publish a new version of candy.css:

```
$ npm version X.Y.Z
```

This runs the checks, bumps the version, pushes the commit and tag to GitHub, and publishes to npm.
