import { codeBlock, siteCopyright } from "./_lib/components.js";
import { html } from "./_lib/html.js";

export const data = {
  layout: "base.11ty.js",
};

export default function () {
  return html`
    <main class="site-main">
      <div class="content">
        <h1 class="site-logo-title">candy.css</h1>
      </div>

      <section>
        <h2>Introduction</h2>
        <p>
          <b class="site-logo">candy.css</b> is a small CSS library for making
          decorative but practical web pages in the style of Web 2.0. Its color
          palette is completely customizable using
          <a
            class="candy-link"
            href="https://developer.mozilla.org/en-US/docs/Web/CSS/--*"
            target="_blank"
            >CSS custom properties.</a
          >
        </p>
      </section>

      <section>
        <h2>Classic installation</h2>
        <p>
          Download
          <a download href="/candy.css" class="candy-link">candy.css</a>
          and use a <code class="candy-code">&lt;link&gt;</code> tag:
        </p>
        ${codeBlock("html", `<link rel="stylesheet" href="candy.css" />`)}
        <p>
          <small>
            Looking for the old version of <b class="site-logo">candy.css</b>?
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
        ${codeBlock("javascript", `import "@wavebeem/candy-css";`)}
      </section>

      <section>${siteCopyright()}</section>
    </main>
  `.unsafeHTML;
}
