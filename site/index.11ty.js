import { siteCopyright } from "./_lib/components.js";
import { getCssSize } from "./_lib/css-size.js";
import { html } from "./_lib/html.js";

export const data = {
  layout: "base.11ty.js",
};

export default async function () {
  const cssSize = await getCssSize();
  return html`
    <main class="x-main">
      <div class="x-content x-home-hero">
        <div>
          <h1 class="x-logo-title">candy.css</h1>
          <div class="candy-prose">
            <p>
              <b class="x-logo">candy.css</b> is a small CSS library that adds
              eye candy to practical web pages, inspired by Web 2.0. You can
              change every color with
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/CSS/--*"
                target="_blank"
                >CSS custom properties</a
              >.
            </p>
          </div>
          <div class="x-flex-row-wrap x-home-links">
            <a href="/docs/" class="candy-button candy-button--primary"
              >Read the docs</a
            >
            <a href="/examples/" class="candy-button">See examples</a>
          </div>
        </div>

        <div class="x-home-sample candy-box candy-surface candy-shadow">
          <div class="x-home-sample-title candy-striped">
            Pastry Order &ndash; Live Demo
          </div>
          <div class="x-home-sample-body">
            <label class="candy-field">
              <div>Pastry</div>
              <select name="pastry" class="candy-select" autocomplete="off">
                <option>Macaron</option>
                <option>Éclair</option>
                <option>Croissant</option>
              </select>
            </label>
            <label class="candy-field">
              <div>Pickup name</div>
              <input
                name="name"
                type="text"
                class="candy-input"
                autocomplete="off"
              />
            </label>
            <fieldset class="candy-fieldset" aria-label="Extras">
              <label class="candy-choice">
                <input
                  class="candy-checkbox"
                  type="checkbox"
                  name="warm"
                  autocomplete="off"
                />
                <div>Warm it up</div>
              </label>
              <label class="candy-choice">
                <input
                  class="candy-checkbox"
                  type="checkbox"
                  name="gift-box"
                  autocomplete="off"
                />
                <div>Add a gift box (+$2.00)</div>
              </label>
            </fieldset>
            <div class="x-flex-row-wrap x-home-sample-actions">
              <button type="button" class="candy-button">Cancel</button>
              <button type="button" class="candy-button candy-button--primary">
                Place order
              </button>
            </div>
          </div>
        </div>
      </div>

      <section>
        <h2>Install</h2>
        <div class="x-columns-2 x-gap-l x-home-install">
          <div>
            <h3>Self-hosting</h3>
            <div class="candy-prose">
              <p>
                Download
                <a download href="/candy.css">candy.css</a>
                (${cssSize.raw}, or ${cssSize.brotli} compressed with brotli)
                and load it after a file that sets your layer order:
              </p>
              <pre class="candy-pre language-html">
&lt;link rel="stylesheet" href="layers.css" />
&lt;link rel="stylesheet" href="candy.css" /></pre
              >
              <p>
                <small>
                  Please serve it from your own site instead of linking to this
                  one, since this copy changes with every release. The old
                  version is still available as
                  <a download href="/candy-v0.3.0.css">candy-v0.3.0.css</a>.
                </small>
              </p>
            </div>
          </div>
          <div>
            <h3>Bundlers</h3>
            <div class="candy-prose">
              <p>
                If you're using <a href="https://vite.dev/">Vite</a>,
                <a href="https://nextjs.org/">Next.js</a>, or any other build
                tool that can load CSS from npm packages:
              </p>
              <pre>npm install @wavebeem/candy-css</pre>
              <p>
                Then import it from your main CSS file, after a file that sets
                your layer order:
              </p>
              <pre class="candy-pre language-css">
@import "./layers.css";
@import "@wavebeem/candy-css/candy.css";</pre
              >
            </div>
          </div>
        </div>
        <div class="candy-prose">
          <p>
            <code>layers.css</code> is one line, like
            <code>@layer reset, candy, site;</code>, so your CSS reset goes
            underneath <b class="x-logo">candy.css</b> and your styles go on
            top. See <a href="/docs/#layers">Layers</a> for why it needs its own
            file. If you use Next.js, read that section closely, since it moves
            CSS around in ways that break the usual shortcuts.
          </p>
        </div>
      </section>

      <section>${siteCopyright()}</section>
    </main>
  `.unsafeHTML;
}
