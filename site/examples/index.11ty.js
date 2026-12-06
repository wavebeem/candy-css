import { siteCopyright } from "../_lib/components.js";
import { html } from "../_lib/html.js";

export const data = { layout: "base.11ty.js" };

export default function () {
  return html`
    <main class="x-main">
      <div class="x-content">
        <h1>Examples</h1>
      </div>

      <section>
        <h2>On background</h2>
        <div class="x-columns-2 x-gap-s">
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

      <section>${siteCopyright()}</section>
    </main>
  `.unsafeHTML;
}
