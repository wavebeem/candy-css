# Changelog

## v1.0.0

- A complete redesign: less color and no glossy textures, but still full of Web 2.0 flavor, with modern sizing and spacing. Read the [upgrade guide](https://candy.wavebeem.com/docs/#upgrading) to move from v0.3.

- Import the CSS with `import "@wavebeem/candy-css/candy.css"` instead of `import "@wavebeem/candy-css"`

- All styles are inside `@layer candy`

  - `@layer reset, candy, site;` in your CSS so that reset styles come before candy.css, and site styles come after

- All color and size custom properties were replaced. See the [theming docs](https://candy.wavebeem.com/docs/#theming) for the new colors.

## v0.3.0

- `--candy-choice-item-radius` now defaults to `0px`

- `--candy-texture-striped-size` now defaults to `3px`, reducing potential blur issues at different screen sizes

## v0.2.0

- `--candy-texture-striped-size` now defaults to `2px`, making text much easier to read on the background

- `--candy-button-radius` now defaults to `9999px`, giving buttons a rounded "pill" appearance by default

- `--candy-select-radius` now defaults to `6px`, making selects look a little bit more different from text inputs

## v0.1.0

- Initial release to npm
