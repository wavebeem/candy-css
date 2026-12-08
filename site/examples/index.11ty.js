import { siteCopyright } from "../_lib/components.js";
import { html } from "../_lib/html.js";

export const data = { layout: "base.11ty.js" };

const inventory = [
  ["Croissant", "Pastries", 24, "$3.50"],
  ["Pain au chocolat", "Pastries", 18, "$4.00"],
  ["Kouign-amann", "Pastries", 2, "$5.25"],
  ["Danish", "Pastries", 11, "$4.25"],
  ["Carrot cake", "Cakes", 6, "$5.75"],
  ["Opera cake", "Cakes", 4, "$6.50"],
  ["Tres leches", "Cakes", 8, "$5.50"],
  ["Cheesecake", "Cakes", 0, "$6.00"],
  ["Snickerdoodle", "Cookies", 36, "$1.75"],
  ["Shortbread", "Cookies", 40, "$2.00"],
  ["Oatmeal raisin", "Cookies", 15, "$1.75"],
  ["Macaron", "Cookies", 60, "$2.50"],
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
      </div>

      <section>
        <h2>On background</h2>
        <div class="x-columns-2 x-gap-m">
          <div class="x-flex-column x-gap-m">
            <label class="candy-field"
              ><div>Display name</div>
              <input name="display-name" type="text" class="candy-input" />
            </label>
            <label class="candy-field"
              ><div>Favorite animal</div>
              <input name="favorite-animal" type="text" class="candy-input" />
            </label>

            <div class="x-flex-row-wrap">
              <button class="candy-button candy-button--primary">
                Sign up
              </button>
              <button class="candy-button">Log in</button>
            </div>
          </div>

          <div class="x-flex-column x-gap-m">
            <label class="candy-field">
              <div>Macaron</div>
              <select name="macaron" class="candy-select">
                <option selected>Vanilla</option>
                <option>Chocolate</option>
                <option>Pistachio</option>
                <option>Raspberry</option>
              </select>
            </label>
            <label class="candy-field">
              <div>Eclair</div>
              <select name="eclair" class="candy-select">
                <option selected>Chocolate</option>
                <option>Coffee</option>
                <option>Vanilla</option>
                <option>Hazlenut</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section>
        <h2>On cards</h2>
        <div class="x-columns-2 x-gap-s">
          <div class="x-flex-column x-gap-s">
            <div class="candy-card">
              <div class="x-flex-column x-gap-m">
                <div class="x-flex-column x-gap-m">
                  <label class="candy-field"
                    ><div>Display name</div>
                    <input
                      name="display-name"
                      type="text"
                      class="candy-input"
                    />
                  </label>
                  <label class="candy-field"
                    ><div>Favorite animal</div>
                    <input
                      name="favorite-animal"
                      type="text"
                      class="candy-input"
                    />
                  </label>
                </div>

                <div class="x-flex-row-wrap">
                  <button class="candy-button candy-button--primary">
                    Sign up
                  </button>
                  <button class="candy-button">Log in</button>
                </div>
              </div>
            </div>
            <div class="candy-card x-flex-column x-gap-m">
              <label class="candy-field">
                State
                <select name="state" class="candy-select">
                  <option selected disabled>&ndash;</option>
                  <option>Alabama</option>
                  <option>Alaska</option>
                  <option>Arizona</option>
                  <option>Arkansas</option>
                  <option>California</option>
                  <option>Colorado</option>
                  <option>Connecticut</option>
                  <option>Delaware</option>
                  <option>Florida</option>
                  <option>Georgia</option>
                  <option>Hawaii</option>
                  <option>Idaho</option>
                  <option>Illinois</option>
                  <option>Indiana</option>
                  <option>Iowa</option>
                  <option>Kansas</option>
                  <option>Kentucky</option>
                  <option>Louisiana</option>
                  <option>Maine</option>
                  <option>Maryland</option>
                  <option>Massachusetts</option>
                  <option>Michigan</option>
                  <option>Minnesota</option>
                  <option>Mississippi</option>
                  <option>Missouri</option>
                  <option>Montana</option>
                  <option>Nebraska</option>
                  <option>Nevada</option>
                  <option>New Hampshire</option>
                  <option>New Jersey</option>
                  <option>New Mexico</option>
                  <option>New York</option>
                  <option>North Carolina</option>
                  <option>North Dakota</option>
                  <option>Ohio</option>
                  <option>Oklahoma</option>
                  <option selected>Oregon</option>
                  <option>Pennsylvania</option>
                  <option>Rhode Island</option>
                  <option>South Carolina</option>
                  <option>South Dakota</option>
                  <option>Tennessee</option>
                  <option>Texas</option>
                  <option>Utah</option>
                  <option>Vermont</option>
                  <option>Virginia</option>
                  <option>Washington</option>
                  <option>West Virginia</option>
                  <option>Wisconsin</option>
                  <option>Wyoming</option>
                </select>
              </label>

              <label class="candy-field">
                <div>Delivery instructions</div>
                <textarea
                  name="delivery-instructions"
                  rows="4"
                  class="candy-input"
                ></textarea>
              </label>

              <div>
                <button class="candy-button candy-button--primary">Save</button>
              </div>
            </div>
          </div>

          <div class="candy-card">
            <div class="x-flex-column x-gap-m">
              <fieldset class="candy-fieldset">
                <legend class="candy-legend">Favorite animal</legend>
                <label class="candy-choice">
                  <input
                    checked
                    type="radio"
                    class="candy-radio"
                    name="r-favorite-animal"
                    value="cat"
                  />
                  <div>Cat</div>
                </label>
                <label class="candy-choice">
                  <input
                    type="radio"
                    class="candy-radio"
                    name="r-favorite-animal"
                    value="dog"
                  />
                  <div>Dog</div>
                </label>
                <label class="candy-choice">
                  <input
                    type="radio"
                    class="candy-radio"
                    name="r-favorite-animal"
                    value="other"
                  />
                  <div>Other</div>
                </label>
                <label class="candy-choice">
                  <input
                    type="radio"
                    class="candy-radio"
                    name="r-favorite-animal"
                    value="Disabled"
                    disabled
                  />
                  <div>Disabled</div>
                </label>
                <label class="candy-choice">
                  <input
                    type="radio"
                    class="candy-radio"
                    name="r-favorite-animal-disabled"
                    value="Disabled checked"
                    disabled
                    checked
                  />
                  <div>Disabled checked</div>
                </label>
              </fieldset>

              <fieldset class="candy-fieldset">
                <legend class="candy-legend">Pizza toppings</legend>
                <label class="candy-choice">
                  <input
                    checked
                    type="checkbox"
                    class="candy-checkbox"
                    name="r-pizza"
                    value="cat"
                    id="r-pizza-pineapple"
                  />
                  <div>Pineapple</div>
                </label>
                <label class="candy-choice">
                  <input
                    type="checkbox"
                    class="candy-checkbox"
                    name="r-pizza"
                    value="dog"
                    id="r-pizza-mushroom"
                  />
                  <div>Mushroom</div>
                </label>
                <label class="candy-choice">
                  <input
                    type="checkbox"
                    class="candy-checkbox"
                    name="r-pizza"
                    value="Other"
                    id="r-pizza-olives"
                  />
                  <div>Olives</div>
                </label>
                <label class="candy-choice">
                  <input
                    type="checkbox"
                    class="candy-checkbox"
                    name="r-pizza"
                    value="Disabled"
                    id="r-pizza-disabled"
                    disabled
                  />
                  <div>Disabled</div>
                </label>
                <label class="candy-choice">
                  <input
                    type="checkbox"
                    class="candy-checkbox"
                    name="r-pizza"
                    value="Disabled"
                    id="r-pizza-disabled"
                    disabled
                    checked
                  />
                  <div>Disabled checked</div>
                </label>
              </fieldset>
              <div>
                <button class="candy-button candy-button--primary">Save</button>
              </div>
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
                <div class="x-flex-column">
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Croissant</a
                  >
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Pain au chocolat</a
                  >
                  <a
                    href="#"
                    class="x-toc-link candy-link candy-link--plain candy-focus--inset candy-interactive"
                    >Kouign-amann</a
                  >
                </div>
              </details>
              <details open>
                <summary>Cakes</summary>
                <div class="x-flex-column">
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
                <div class="x-flex-column">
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
                  </tbody>
                  <tfoot>
                    <tr>
                      <th colspan="2">Subtotal</th>
                      <td class="candy-table-numeric">$21.50</td>
                    </tr>
                    <tr>
                      <th colspan="2">Tax</th>
                      <td class="candy-table-numeric">$1.94</td>
                    </tr>
                    <tr>
                      <th colspan="2">Total</th>
                      <th class="candy-table-numeric">$23.44</th>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div>
                <button class="candy-button candy-button--primary">
                  Check out
                </button>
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
            <div>
              <button class="candy-button candy-button--primary">
                Add item
              </button>
            </div>
          </div>
        </div>
        <div>
          <h2>Chat</h2>
          <div>
            <div class="x-panel candy-box">
              <div class="x-chat-log">
                <div class="x-chat-message candy-surface">
                  Do you have any kouign-amann left?
                </div>
                <div class="x-chat-message x-chat-message--mine">
                  Two left! Want me to hold them for you?
                </div>
                <div class="x-chat-message candy-surface">
                  Yes please. I'll be there in 20 minutes.
                </div>
                <div class="x-chat-message x-chat-message--mine">
                  See you soon.
                </div>
              </div>
              <hr class="candy-divider" />
              <div class="x-chat-composer candy-surface">
                <div class="x-chat-toolbar" role="toolbar" aria-label="Format">
                  <button
                    type="button"
                    aria-label="Bold"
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

      <section>${siteCopyright()}</section>
    </main>
  `.unsafeHTML;
}
