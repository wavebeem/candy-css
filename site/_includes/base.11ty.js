import { assetUrl } from "../_lib/asset-url.js";
import { siteNav } from "../_lib/components.js";
import { html } from "../_lib/html.js";

export default function ({ title, content }) {
  return html`<!doctype html>
    <html lang="en" class="candy-root">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${title ? `${title} | candy.css` : "candy.css"}</title>
        <link rel="icon" sizes="16x16" href="${assetUrl("favicon-16.png")}" />
        <link rel="icon" sizes="32x32" href="${assetUrl("favicon-32.png")}" />
        <link
          rel="icon"
          sizes="180x180"
          href="${assetUrl("favicon-180.png")}"
        />
        <link
          rel="icon"
          sizes="192x192"
          href="${assetUrl("favicon-192.png")}"
        />
        <link
          rel="icon"
          sizes="512x512"
          href="${assetUrl("favicon-512.png")}"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="${assetUrl("favicon-180.png")}"
        />
        <link rel="stylesheet" href="/candy.css" />
        <link rel="stylesheet" href="/site.css" />
        <script
          async
          defer
          data-domain="candy.wavebeem.com"
          src="https://plausible.io/js/plausible.js"
        ></script>
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@wavebeem" />
        <meta name="twitter:creator" content="@wavebeem" />
        <meta name="og:title" content="candy.css" />
        <meta
          name="og:description"
          content="A glossy CSS library inspired by Web 2.0 design"
        />
        <meta
          name="og:image"
          content="https://candy.wavebeem.com${assetUrl("favicon-512.png")}"
        />
      </head>
      <body>
        <header class="site-header candy-striped candy-shadow">
          <div>
            <a href="/" class="candy-link-plain"
              ><b class="site-logo">candy.css</b></a
            >
          </div>
          ${siteNav()}
        </header>
        ${{ unsafeHTML: content }}
      </body>
    </html>`.unsafeHTML;
}
