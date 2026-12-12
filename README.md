# candy.css

Docs and examples are at [candy.wavebeem.com](https://candy.wavebeem.com).

## Development

To run the docs site locally:

```
$ npm install
$ npm run dev
```

Open your browser to the URL printed in your terminal. Edit the Sass files in `src/`. Only the compiled `dist/candy.css` gets published to npm.

> If you don't have npm, [install Node.js](https://nodejs.org/en/download/), which comes with it.

## Publishing

To publish a new version of candy.css:

```
$ npm version X.Y.Z
```

This runs the checks, bumps the version, pushes the commit and tag to GitHub, and publishes to npm.
