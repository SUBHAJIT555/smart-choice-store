const smartChoiceStore = require("./sites/smart-choice-store");
const trueBasket = require("./sites/true-basket");

const themes = {
  "smart-choice-store": smartChoiceStore,
  "true-basket": trueBasket,
  "daily-cart": smartChoiceStore,
};

const themeId = process.env.NEXT_PUBLIC_SITE_THEME || "smart-choice-store";

module.exports = themes[themeId] || smartChoiceStore;
