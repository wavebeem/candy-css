import { codeBlock, siteCopyright } from "./_lib/components.js";
import { getCssSize } from "./_lib/css-size.js";
import { html } from "./_lib/html.js";

export const data = {
  layout: "base.11ty.js",
};

export default async function () {
  const cssSize = await getCssSize();
  return html`
    <main class="x-main">
      <div class="x-content">
        <h1 class="x-logo-title">candy.css</h1>
      </div>

      <section>
        <h2>Introduction</h2>
        <p>
          <b class="x-logo">candy.css</b> is a small CSS library that adds eye
          candy to practical web pages, inspired by Web 2.0. Its color palette
          is completely customizable using
          <a
            class="candy-link"
            href="https://developer.mozilla.org/en-US/docs/Web/CSS/--*"
            target="_blank"
            >CSS custom properties.</a
          >
        </p>
      </section>

      <section>
        <h2>Self-hosting</h2>
        <p>
          Download
          <a download href="/candy.css" class="candy-link">candy.css</a>
          (${cssSize.raw}, or ${cssSize.brotli} compressed with brotli) and use
          a <code class="candy-code">&lt;link&gt;</code> tag:
        </p>
        ${codeBlock("html", `<link rel="stylesheet" href="candy.css" />`)}
        <p>
          <small>
            Please serve it from your own site instead of linking to this one,
            since this copy changes with every release.
          </small>
        </p>
        <p>
          <small>
            Looking for the old version of <b class="x-logo">candy.css</b>?
            Download
            <a download href="/candy-v0.3.0.css" class="candy-link">
              candy-v0.3.0.css</a
            >.
          </small>
        </p>
      </section>

      <section>
        <h2>Bundler installation</h2>
        <p>
          If you're using
          <a class="candy-link" href="https://nextjs.org/">Next.js</a>,
          <a
            href="https://webpack.js.org/loaders/css-loader/"
            class="candy-link"
            >webpack with css-loader</a
          >, or any other build system capable of loading CSS from npm packages:
        </p>
        <pre class="candy-pre">npm install @wavebeem/candy-css</pre>
        <p>Then load the CSS through your JavaScript:</p>
        ${codeBlock("javascript", `import "@wavebeem/candy-css/candy.css";`)}
      </section>

      <section>${siteCopyright()}</section>
    </main>
  `.unsafeHTML;
}
