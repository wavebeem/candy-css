# candy.css

Go to [candy.wavebeem.com](https://candy.wavebeem.com) for examples, documentation, and usage.

## Development

To run the docs site locally:

```
$ npm install
$ npm run dev
```

Open your browser to the URL printed in your terminal. Edit the Sass files in `src/`. Only the compiled `dist/candy.css` gets published to npm.

> If you're unfamiliar with npm, you can [download the Node.js installer here](https://nodejs.org/en/download/) to get started with npm. Read more about [how to use npm here](https://docs.npmjs.com/about-npm/).

## Publishing

To publish a new version of candy.css:

```
$ npm version X.Y.Z
```

This runs the checks, bumps the version, pushes the commit and tag to GitHub, and publishes to npm.
