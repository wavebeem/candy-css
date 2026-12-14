# Changelog

## v1.0.0

- Redesigned with less color, no glossy textures, and more modern sizing and spacing. Read the [upgrade guide](https://candy.wavebeem.com/docs/#upgrading) to move from v0.3.

- Added automatic dark mode

- Import the CSS with `import "@wavebeem/candy-css/candy.css"` instead of `import "@wavebeem/candy-css"`

- All styles are inside `@layer candy`

  - Start your CSS with `@layer reset, candy, site;` and load candy.css after it, so your reset goes under candy.css and your site styles go on top

- All color and size custom properties were replaced. See the [theming docs](https://candy.wavebeem.com/docs/#theming) for the new colors.

## v0.3.0

- `--candy-choice-item-radius` now defaults to `0px`

- `--candy-texture-striped-size` now defaults to `3px`, which blurs less on some screens

## v0.2.0

- `--candy-texture-striped-size` now defaults to `2px`, so text on it is easier to read

- `--candy-button-radius` now defaults to `9999px`, for pill-shaped buttons

- `--candy-select-radius` now defaults to `6px`, so selects look less like text inputs

## v0.1.0

- Initial release to npm
