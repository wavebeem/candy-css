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
            <div><small>System</small></div>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="system"
                checked
              />
              <div><b class="x-logo">candy.css</b> <small>(System)</small></div>
            </label>
            <div><small>Light</small></div>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="light"
              />
              <div><b class="x-logo">candy.css</b> <small>(Light)</small></div>
            </label>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="cotton-candy"
              />
              <div>Cotton Candy</div>
            </label>
            <div><small>Dark</small></div>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="dark"
              />
              <div><b class="x-logo">candy.css</b> <small>(Dark)</small></div>
            </label>
            <label class="candy-choice">
              <input
                class="candy-radio"
                type="radio"
                name="theme"
                value="pro"
              />
              <div>Pro</div>
            </label>
          </fieldset>
        </details>
        <div class="candy-prose">
          <p>
            These examples mix <b class="x-logo">candy.css</b> classes and
            custom properties with a bit of CSS specific to this site. Use them
            to see how you can extend <b class="x-logo">candy.css</b> to fit a
            real app.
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
            <fieldset class="candy-fieldset">
              <label class="candy-choice">
                <input
                  class="candy-checkbox"
                  type="checkbox"
                  name="weekly-menu"
                  autocomplete="off"
                  checked
                />
                <div>
                  I agree to the
                  <a class="candy-link" href="#">terms and conditions</a>
                </div>
              </label>
              <label class="candy-choice">
                <input
                  class="candy-checkbox"
                  type="checkbox"
                  name="weekly-menu"
                  autocomplete="off"
                />
                <div>Subscribe me to the newsletter</div>
              </label>
            </fieldset>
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
                <div>Express delivery (not available)</div>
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
                class="candy-input candy-input--autosize"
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
                  <div class="x-chat-message">hey, you up?</div>
                  <div class="x-chat-message">i'm bored and can't sleep</div>
                </div>
                <div class="x-chat-run x-chat-run--mine">
                  <div class="x-chat-message">yeah i'm just playing games</div>
                </div>
                <div class="x-chat-run">
                  <div class="x-chat-message">can i join?</div>
                </div>
                <div class="x-chat-run x-chat-run--mine">
                  <div class="x-chat-message">
                    sure, let's hop in vc in my server
                  </div>
                  <div class="x-chat-message">see you there</div>
                </div>
              </div>
              <!-- <hr class="candy-divider" /> -->
              <div class="x-chat-composer candy-surface">
                <div class="x-chat-send">
                  <textarea
                    name="chat-message"
                    rows="1"
                    aria-label="Message"
                    placeholder="Write a message…"
                    class="candy-input candy-input--autosize"
                  ></textarea>
                  <button
                    class="candy-button candy-button--primary candy-button--icon"
                    aria-label="Send"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 12H6" />
                      <path
                        d="M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>${siteCopyright()}</section>
    </main>
  `.unsafeHTML;
}
