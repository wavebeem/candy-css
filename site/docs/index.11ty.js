import { codeBlock } from "../_lib/components.js";
import { html } from "../_lib/html.js";
import { loadSections } from "./sections.js";

function renderTOCLink({ id, title }) {
  return html`<a
    href="#${id}"
    class="toc-link candy-link-subtle candy-focus-inset"
    >${{ unsafeHTML: title }}</a
  >`;
}

function renderExample(example) {
  if (!example) {
    return null;
  }
  return html`
    <h3>Example</h3>
    <div class="site-example">${{ unsafeHTML: example }}</div>
    <details class="candy-disclosure site-show-code">
      <summary>Show code</summary>
      ${codeBlock("html", example)}
    </details>
  `;
}

function renderSection({ id, title, description, example, snippet }) {
  return html`
    <section>
      <h2 id="${id}">
        <a href="#${id}" class="candy-link-plain">${{ unsafeHTML: title }}</a>
      </h2>
      <div class="candy-prose">${{ unsafeHTML: description }}</div>
      ${snippet ? codeBlock("css", snippet) : null} ${renderExample(example)}
    </section>
  `;
}

export const data = {
  layout: "base.11ty.js",
  title: "Docs",
};

export default function () {
  const sections = loadSections();
  return html`
    <main class="site-main docs-container">
      <nav class="docs-sidebar site-toc">${sections.map(renderTOCLink)}</nav>

      <div class="docs-content">
        <div class="content">
          <h1>Docs</h1>
          <details class="candy-disclosure docs-toc-mobile">
            <summary>Table of contents</summary>
            <div class="candy-box">
              <nav class="site-toc">${sections.map(renderTOCLink)}</nav>
            </div>
          </details>
        </div>
        ${sections.map(renderSection)}
      </div>
    </main>
  `.unsafeHTML;
}
