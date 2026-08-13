const BASE_SERVINGS = 2;
let currentServings = BASE_SERVINGS;

const servingsDisplay = document.getElementById("servingsDisplay");
const decreaseButton = document.getElementById("decreaseServings");
const increaseButton = document.getElementById("increaseServings");
const ingredients = document.querySelectorAll(".ingredients li[data-base-amount]");

function formatFraction(value) {
  const whole = Math.floor(value);
  const decimal = value - whole;

  const fractions = [
    { value: 0.125, text: "⅛" },
    { value: 0.167, text: "⅙" },
    { value: 0.25, text: "¼" },
    { value: 0.333, text: "⅓" },
    { value: 0.375, text: "⅜" },
    { value: 0.5, text: "½" },
    { value: 0.625, text: "⅝" },
    { value: 0.667, text: "⅔" },
    { value: 0.75, text: "¾" },
    { value: 0.875, text: "⅞" }
  ];

  let closest = null;
  let smallestDifference = Infinity;

  fractions.forEach(fraction => {
    const difference = Math.abs(decimal - fraction.value);
    if (difference < smallestDifference) {
      smallestDifference = difference;
      closest = fraction;
    }
  });

  if (closest && smallestDifference < 0.035) {
    if (whole === 0) {
      return closest.text;
    }
    return `${whole} ${closest.text}`;
  }

  return value
    .toFixed(2)
    .replace(/0+$/, "")
    .replace(/\.$/, "");
}

function updateIngredients() {
  const multiplier = currentServings / BASE_SERVINGS;

  ingredients.forEach(ingredient => {
    const baseAmount = Number(ingredient.dataset.baseAmount);
    const unit = ingredient.dataset.unit;
    const newAmount = baseAmount * multiplier;
    const amountElement = ingredient.querySelector(".amount");

    amountElement.textContent = `${formatFraction(newAmount)} ${unit}`;
  });

  servingsDisplay.textContent = `${currentServings} ${
    currentServings === 1 ? "serving" : "servings"
  }`;
}

increaseButton.addEventListener("click", () => {
  if (currentServings < 50) {
    currentServings += 1;
    updateIngredients();
  }
});

decreaseButton.addEventListener("click", () => {
  if (currentServings > 1) {
    currentServings -= 1;
    updateIngredients();
  }
});

// Initial load update
updateIngredients();