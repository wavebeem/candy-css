import { siteCopyright } from "../_lib/components.js";
import { html } from "../_lib/html.js";
import { loadSections } from "./sections.js";

function renderTOCLink({ id, title, groupStart }) {
  return html`${groupStart ? html`<hr class="candy-divider x-toc-divider" />` : null}<a
      href="#${id}"
      class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
      >${{ unsafeHTML: title }}</a
    >`;
}

function renderExample(example) {
  if (!example) {
    return null;
  }
  return html`
    <h3>Example</h3>
    <div class="x-example">${{ unsafeHTML: example }}</div>
    <details class="candy-disclosure x-show-code">
      <summary>Show code</summary>
      <pre class="candy-pre language-html">${example}</pre>
    </details>
  `;
}

function renderHelper({ name, language, code }) {
  return html`
    <details class="candy-disclosure x-show-code">
      <summary>Show ${name}</summary>
      <pre class="candy-pre language-${language}">${code}</pre>
    </details>
  `;
}

function renderSection({ id, title, description, helpers, example }) {
  return html`
    <section>
      <h2 id="${id}">
        <a href="#${id}" class="candy-link candy-link--plain"
          >${{ unsafeHTML: title }}</a
        >
      </h2>
      <div class="candy-prose">${{ unsafeHTML: description }}</div>
      ${helpers.map(renderHelper)} ${renderExample(example)}
    </section>
  `;
}

export const data = { layout: "base.11ty.js", title: "Docs" };

export default async function () {
  const sections = await loadSections();
  return html`
    <main class="x-main x-docs-container">
      <nav class="x-docs-sidebar x-toc candy-focus candy-focus--inset">
        ${sections.map(renderTOCLink)}
      </nav>

      <div class="x-docs-content">
        <div class="x-content">
          <h1>Docs</h1>
          <details class="candy-disclosure x-docs-toc-mobile">
            <summary>Table of contents</summary>
            <div class="candy-box">
              <nav class="x-toc candy-focus candy-focus--inset">
                ${sections.map(renderTOCLink)}
              </nav>
            </div>
          </details>
        </div>
        ${sections.map(renderSection)}
        <section>${siteCopyright()}</section>
      </div>
    </main>
  `.unsafeHTML;
}
