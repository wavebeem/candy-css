import Prism from "prismjs";
import { buildDate } from "./build-date.js";
import { html } from "./html.js";

export function siteNav() {
  return html`
    <nav class="x-nav">
      <ul class="x-nav-menu">
        <li>
          <a
            href="/"
            class="x-header-link candy-link candy-link--plain candy-focus candy-focus--inset"
            >Home</a
          >
        </li>
        <li>
          <a
            href="/docs/"
            class="x-header-link candy-link candy-link--plain candy-focus candy-focus--inset"
            >Docs</a
          >
        </li>
        <li>
          <a
            href="/examples/"
            class="x-header-link candy-link candy-link--plain candy-focus candy-focus--inset"
            >Examples</a
          >
        </li>
      </ul>
    </nav>
  `;
}

export function siteCopyright() {
  return html`
    <div class="x-copyright">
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
