import { assetUrl } from "../_lib/asset-url.js";
import { siteNav } from "../_lib/components.js";
import { html } from "../_lib/html.js";

const fonts = [
  "OpenSans.woff2",
  "Jost.woff2",
  "IBMPlexMono-Regular.woff2",
  "IBMPlexMono-Medium.woff2",
];

export default async function ({ title, content, stylesheets = [] }) {
  const [favicon16, favicon32, favicon180, favicon192, favicon512] =
    await Promise.all(
      [16, 32, 180, 192, 512].map((size) => assetUrl(`favicon-${size}.png`)),
    );
  return html`<!doctype html>
    <html lang="en" class="candy-root">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${title ? `${title} | candy.css` : "candy.css"}</title>
        <link rel="icon" sizes="16x16" href="${favicon16}" />
        <link rel="icon" sizes="32x32" href="${favicon32}" />
        <link rel="icon" sizes="180x180" href="${favicon180}" />
        <link rel="icon" sizes="192x192" href="${favicon192}" />
        <link rel="icon" sizes="512x512" href="${favicon512}" />
        <link rel="apple-touch-icon" sizes="180x180" href="${favicon180}" />
        ${fonts.map(
          (font) =>
            html`<link
              rel="preload"
              href="/fonts/${font}"
              as="font"
              type="font/woff2"
              crossorigin
            />`,
        )}
        <link rel="stylesheet" href="/candy.css" />
        <link rel="stylesheet" href="/css/site.css" />
        ${stylesheets.map(
          (href) => html`<link rel="stylesheet" href="${href}" />`,
        )}
        <script
          defer
          data-domain="candy.wavebeem.com"
          data-api="/p/api/event"
          src="/p/js/script.js"
        ></script>
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@wavebeem" />
        <meta name="twitter:creator" content="@wavebeem" />
        <meta name="og:title" content="candy.css" />
        <meta
          name="og:description"
          content="Eye candy for your website: a CSS library inspired by Web 2.0"
        />
        <meta
          name="og:image"
          content="https://candy.wavebeem.com${favicon512}"
        />
      </head>
      <body>
        <header class="x-header candy-striped candy-shadow">
          <a
            href="/"
            class="x-header-link candy-link candy-link--plain candy-focus candy-focus--inset"
            ><b class="x-logo">candy.css</b></a
          >
          ${siteNav()}
        </header>
        ${{ unsafeHTML: content }}
      </body>
    </html>`.unsafeHTML;
}
