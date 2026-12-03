import Prism from "prismjs";
import { buildDate } from "./build-date.js";
import { html } from "./html.js";

export function siteNav() {
  return html`
    <nav class="site-nav">
      <ul class="site-nav-menu">
        <li>
          <a
            href="/"
            class="site-header-link candy-link-subtle candy-focus-inset"
            >Home</a
          >
        </li>
        <li>
          <a
            href="/docs/"
            class="site-header-link candy-link-subtle candy-focus-inset"
            >Docs</a
          >
        </li>
        <li>
          <a
            href="/examples/"
            class="site-header-link candy-link-subtle candy-focus-inset"
            >Examples</a
          >
        </li>
      </ul>
    </nav>
  `;
}

export function siteCopyright() {
  return html`
    <div class="site-copyright">
      &copy; ${buildDate.getFullYear()}
      <a href="https://www.wavebeem.com" class="candy-link">wavebeem</a>
    </div>
  `;
}

export function codeBlock(language, code) {
  return html`<pre class="candy-pre language-${language}"><code>${{
    unsafeHTML: Prism.highlight(code, Prism.languages[language], language),
  }}</code></pre>`;
}
