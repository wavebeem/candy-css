import { siteCopyright } from "../_lib/components.js";
import { html } from "../_lib/html.js";

export const data = {
  layout: "base.11ty.js",
  stylesheets: ["/examples/themes.css"],
};

const inventory = [
  ["Croissant", "Pastries", 24, "$3.50"],
  ["Pain au chocolat", "Pastries", 18, "$4.00"],
  ["Éclair", "Pastries", 2, "$4.50"],
  ["Mille-feuille", "Pastries", 11, "$5.25"],
  ["Carrot cake", "Cakes", 6, "$5.75"],
  ["Opera cake", "Cakes", 4, "$6.50"],
  ["Tres leches", "Cakes", 8, "$5.50"],
  ["Cheesecake", "Cakes", 0, "$6.00"],
  ["Snickerdoodle", "Cookies", 36, "$1.75"],
  ["Shortbread", "Cookies", 40, "$2.00"],
  ["Oatmeal raisin", "Cookies", 15, "$1.75"],
  ["Macaron", "Cookies", 60, "$1.75"],
];

function icon(size, paths) {
  return html`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="${size}"
      height="${size}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      ${paths}
    </svg>
  `;
}

export default function () {
  return html`
    <main class="x-main">
      <div class="x-content">
        <h1>Examples</h1>
        <details class="candy-disclosure x-theme-picker">
          <summary>Change theme</summary>
          <fieldset
            id="x-theme"
            class="candy-fieldset candy-card x-theme-options"
            aria-label="Theme"
          >
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="system"
                checked
              />
              <div>
                <b class="x-logo">candy.css</b> <small>(System)</small>
              </div>
            </label>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="light"
              />
              <div>
                <b class="x-logo">candy.css</b> <small>(Light)</small>
              </div>
            </label>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="dark"
              />
              <div>
                <b class="x-logo">candy.css</b> <small>(Dark)</small>
              </div>
            </label>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="cotton-candy"
              />
              <div>Cotton Candy <small>(Light)</small></div>
            </label>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="pro"
              />
              <div>Pro <small>(Dark)</small></div>
            </label>
          </fieldset>
        </details>
        <div class="candy-prose">
          <p>
            These examples mix <b class="x-logo">candy.css</b> classes
            and custom properties with a bit of CSS specific to this site. Use
            them to see how you can extend
            <b class="x-logo">candy.css</b> to fit a real app.
          </p>
        </div>
      </div>

      <section class="x-columns-2 x-gap-l">
        <div>
          <h2>Sign up</h2>
          <div class="x-flex-column x-gap-m">
            <label class="candy-field">
              <div>Na&shy;me</div>
              <input
                name="handle"
                type="text"
                class="candy-input"
                autocomplete="off"
              />
            </label>
            <label class="candy-field">
              <div>E&shy;mail</div>
              <input
                name="contact"
                type="email"
                class="candy-input"
                autocomplete="off"
              />
            </label>
            <label class="candy-field">
              <div>Favorite pastry</div>
              <select name="favorite-pastry" class="candy-select">
                <option selected>Macaron</option>
                <option>Éclair</option>
                <option>Croissant</option>
                <option>Mille-feuille</option>
              </select>
            </label>
            <label class="candy-choice">
              <input
                class="candy-checkbox"
                type="checkbox"
                name="weekly-menu"
                checked
              />
              <div>Send me the weekly menu</div>
            </label>
            <div class="x-flex-row-wrap">
              <button class="candy-button candy-button--primary">
                Sign up
              </button>
              <button class="candy-button">Log in</button>
            </div>
          </div>
        </div>
        <div>
          <h2>Delivery details</h2>
          <div class="candy-card x-flex-column x-gap-m">
            <fieldset class="candy-fieldset">
              <legend class="candy-legend">Delivery method</legend>
              <label class="candy-choice">
                <input
                  class="candy-radio"
                  type="radio"
                  name="delivery-method"
                  value="pickup"
                />
                <div>Pick up in store</div>
              </label>
              <label class="candy-choice">
                <input
                  class="candy-radio"
                  type="radio"
                  name="delivery-method"
                  value="delivery"
                  checked
                />
                <div>Local delivery</div>
              </label>
              <label class="candy-choice">
                <input
                  class="candy-radio"
                  type="radio"
                  name="delivery-method"
                  value="express"
                  disabled
                />
                <div>Express delivery (sold out today)</div>
              </label>
            </fieldset>
            <label class="candy-field">
              <div>Add&shy;ress</div>
              <input
                name="destination"
                type="text"
                class="candy-input"
                autocomplete="off"
              />
            </label>
            <label class="candy-field">
              <div>Delivery instructions</div>
              <textarea
                name="delivery-instructions"
                rows="3"
                class="candy-input"
              ></textarea>
            </label>
            <div class="x-flex-row-wrap">
              <button class="candy-button candy-button--primary">Save</button>
              <button class="candy-button">Cancel</button>
            </div>
          </div>
        </div>
      </section>

      <section class="x-columns-2 x-gap-l">
        <div>
          <h2>Sidebar</h2>
          <div>
            <nav
              class="candy-accordion candy-accordion--flush candy-box candy-surface"
            >
              <details open>
                <summary>Pastries</summary>
                <div class="x-flex-column x-toc-group">
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Croissant</a
                  >
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Éclair</a
                  >
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Mille-feuille</a
                  >
                </div>
              </details>
              <details open>
                <summary>Cakes</summary>
                <div class="x-flex-column x-toc-group">
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Carrot cake</a
                  >
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Opera cake</a
                  >
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Tres leches</a
                  >
                </div>
              </details>
              <details>
                <summary>Cookies</summary>
                <div class="x-flex-column x-toc-group">
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Snickerdoodle</a
                  >
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Shortbread</a
                  >
                </div>
              </details>
            </nav>
          </div>
        </div>
        <div>
          <h2>Order summary</h2>
          <div>
            <div class="x-flex-column x-gap-m">
              <div class="candy-box candy-table-scroll">
                <table class="candy-table x-table-receipt">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th class="candy-table-numeric">Qty</th>
                      <th class="candy-table-numeric">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Croissant</td>
                      <td class="candy-table-numeric">2</td>
                      <td class="candy-table-numeric">$7.00</td>
                    </tr>
                    <tr>
                      <td>Opera cake</td>
                      <td class="candy-table-numeric">1</td>
                      <td class="candy-table-numeric">$6.50</td>
                    </tr>
                    <tr>
                      <td>Shortbread</td>
                      <td class="candy-table-numeric">4</td>
                      <td class="candy-table-numeric">$8.00</td>
                    </tr>
                    <tr>
                      <td>Pain au chocolat</td>
                      <td class="candy-table-numeric">3</td>
                      <td class="candy-table-numeric">$12.00</td>
                    </tr>
                    <tr>
                      <td>Éclair</td>
                      <td class="candy-table-numeric">2</td>
                      <td class="candy-table-numeric">$9.00</td>
                    </tr>
                    <tr>
                      <td>Macaron</td>
                      <td class="candy-table-numeric">6</td>
                      <td class="candy-table-numeric">$10.50</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <th colspan="2">Subtotal</th>
                      <td class="candy-table-numeric">$53.00</td>
                    </tr>
                    <tr>
                      <th colspan="2">Tax</th>
                      <td class="candy-table-numeric">$4.77</td>
                    </tr>
                    <tr>
                      <th colspan="2">Total</th>
                      <th class="candy-table-numeric">$57.77</th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="x-columns-2 x-gap-l">
        <div>
          <h2>Data table</h2>
          <div class="x-flex-column x-gap-m">
            <div class="x-panel candy-box candy-surface">
              <div class="x-panel-toolbar">
                <input
                  type="search"
                  name="inventory-search"
                  aria-label="Search inventory"
                  placeholder="Search…"
                  class="candy-input"
                />
                <select
                  name="inventory-category"
                  aria-label="Category"
                  class="candy-select"
                >
                  <option selected>All categories</option>
                  <option>Pastries</option>
                  <option>Cakes</option>
                  <option>Cookies</option>
                </select>
              </div>
              <hr class="candy-divider" />
              <div class="candy-focus candy-table-scroll" tabindex="0">
                <table class="candy-table candy-table--sticky x-table-wide">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Category</th>
                      <th class="candy-table-numeric">Stock</th>
                      <th class="candy-table-numeric">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${inventory.map(
                      ([item, category, stock, price]) => html`
                        <tr>
                          <td>${item}</td>
                          <td>${category}</td>
                          <td class="candy-table-numeric">${stock}</td>
                          <td class="candy-table-numeric">${price}</td>
                        </tr>
                      `,
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2>Chat</h2>
          <div>
            <div class="x-panel candy-box">
              <div class="x-chat-log">
                <div class="x-chat-run">
                  <div class="x-chat-message">
                    Do you have any éclairs left?
                  </div>
                  <div class="x-chat-message">
                    Or croissants, I'm not picky.
                  </div>
                </div>
                <div class="x-chat-run x-chat-run--mine">
                  <div class="x-chat-message">
                    Two éclairs left! Want me to hold them for you?
                  </div>
                </div>
                <div class="x-chat-run">
                  <div class="x-chat-message">
                    Yes please. I'll be there in 20 minutes.
                  </div>
                </div>
                <div class="x-chat-run x-chat-run--mine">
                  <div class="x-chat-message">
                    Done, they're under your name.
                  </div>
                  <div class="x-chat-message">
                    Croissants are gone, but the profiteroles just came out of
                    the oven.
                  </div>
                </div>
                <div class="x-chat-run">
                  <div class="x-chat-message">
                    Even better. Add two of those too.
                  </div>
                </div>
              </div>
              <hr class="candy-divider" />
              <div class="x-chat-composer candy-surface">
                <div class="x-chat-send">
                  <input
                    type="text"
                    name="chat-message"
                    aria-label="Message"
                    placeholder="Write a message…"
                    class="candy-input"
                  />
                  <button class="candy-button candy-button--primary">
                    ${icon(
                      20,
                      html`
                        <path
                          d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"
                        />
                        <path d="m21.854 2.147-10.94 10.939" />
                      `,
                    )}
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="x-columns-2 x-gap-l">
        <div>
          <h2>Editor</h2>
          <div class="candy-field">
            <div id="x-editor-label">Notes</div>
            <div class="x-editor candy-box candy-surface">
              <div class="x-editor-toolbar" role="toolbar" aria-label="Format">
                <button
                  type="button"
                  aria-label="Bold"
                  title="Bold"
                  class="x-icon-button candy-interactive"
                >
                  ${icon(
                    16,
                    html`
                      <path
                        d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"
                      />
                    `,
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Italic"
                  title="Italic"
                  class="x-icon-button candy-interactive"
                >
                  ${icon(
                    16,
                    html`
                      <path d="M19 4h-9" />
                      <path d="M14 20H5" />
                      <path d="M15 4 9 20" />
                    `,
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Link"
                  title="Link"
                  class="x-icon-button candy-interactive"
                >
                  ${icon(
                    16,
                    html`
                      <path
                        d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                      />
                      <path
                        d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                      />
                    `,
                  )}
                </button>
              </div>
              <hr class="candy-divider" />
              <div
                class="x-editor-content candy-background candy-shadow--inset"
                contenteditable="true"
                role="textbox"
                aria-multiline="true"
                aria-labelledby="x-editor-label"
              >
                <p>
                  Hold <strong>two éclairs</strong> and two profiteroles for
                  pickup at <em>10:30</em>.
                </p>
                <p>Croissants are sold out until tomorrow.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>${siteCopyright()}</section>
    </main>
  `.unsafeHTML;
}
