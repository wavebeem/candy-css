const html = String.raw;

function* range(start, end) {
  for (let i = start; i < end; i++) {
    yield i;
  }
}

function htmlToCode(code) {
  // - Remove initial newlines
  // - Remove trailing whitespace
  // - Split on newlinesæ
  const lines = code.replace(/^\n*/, "").replace(/\s+$/, "").split("\n");
  const match = lines[0].match(/^[ ]*/);
  if (match) {
    const length = match[0].length;
    line: for (const [index, value] of lines.entries()) {
      lines[index] = value;
      for (const i of range(0, length)) {
        if (value[i] !== " ") {
          continue line;
        }
        lines[index] = lines[index].slice(1);
      }
    }
  }
  return lines.join("\n");
}

class InjectExample extends HTMLElement {
  connectedCallback() {
    const name = this.dataset.example;
    const template = document.getElementById(`template-${name}`);
    const div = document.createElement("div");
    div.dataset.exampleName = name;
    div.dataset.exampleType = "result";
    div.append(template.content.cloneNode(true));
    const divH3 = document.createElement("h3");
    divH3.textContent = "Example";
    const pre = document.createElement("pre");
    pre.className = "candy-code language-html";
    pre.textContent = htmlToCode(template.innerHTML);
    setTimeout(() => {
      Prism.highlightElement(pre);
    });
    pre.dataset.exampleName = name;
    pre.dataset.exampleType = "html";
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Show code";
    summary.className = "candy-label candy-link-subtle site-summary-link";
    details.insertAdjacentElement("beforeend", summary);
    details.insertAdjacentElement("beforeend", pre);
    this.insertAdjacentElement("beforeend", divH3);
    this.insertAdjacentElement("beforeend", div);
    this.insertAdjacentElement("beforeend", details);
  }
}

customElements.define("inject-example", InjectExample);

class SiteToc extends HTMLElement {
  connectedCallback() {
    for (const h2 of document.querySelectorAll("h2")) {
      const a = document.createElement("a");
      a.href = `#${h2.id}`;
      a.textContent = h2.textContent;
      a.className = "toc-link candy-link-subtle";
      this.append(a);
      h2.innerHTML = html`<a href="#${h2.id}" class="candy-link-plain"
        >${h2.innerHTML}</a
      >`;
    }
  }
}

customElements.define("site-toc", SiteToc);
