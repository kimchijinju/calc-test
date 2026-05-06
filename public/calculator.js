const expressionEl = document.querySelector("#expression");
const resultEl = document.querySelector("#result");
const keysEl = document.querySelector(".keys");

const state = {
  displayValue: "0",
  firstOperand: null,
  operator: null,
  waitingForSecondOperand: false,
  expression: "",
  hasError: false,
};

function updateDisplay() {
  resultEl.value = state.displayValue;
  resultEl.textContent = state.displayValue;
  expressionEl.textContent = state.expression;
}

function resetCalculator() {
  state.displayValue = "0";
  state.firstOperand = null;
  state.operator = null;
  state.waitingForSecondOperand = false;
  state.expression = "";
  state.hasError = false;
  updateDisplay();
}

function recoverFromError() {
  if (state.hasError) {
    resetCalculator();
  }
}

function inputNumber(number) {
  recoverFromError();

  if (state.waitingForSecondOperand) {
    state.displayValue = number;
    state.waitingForSecondOperand = false;
    updateDisplay();
    return;
  }

  state.displayValue = state.displayValue === "0" ? number : state.displayValue + number;
  updateDisplay();
}

function inputDecimal() {
  recoverFromError();

  if (state.waitingForSecondOperand) {
    state.displayValue = "0.";
    state.waitingForSecondOperand = false;
    updateDisplay();
    return;
  }

  if (!state.displayValue.includes(".")) {
    state.displayValue += ".";
    updateDisplay();
  }
}

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return "Error";
  }

  return String(Number.parseFloat(value.toPrecision(12)));
}

function calculate(first, second, operator) {
  switch (operator) {
    case "+":
      return first + second;
    case "-":
      return first - second;
    case "×":
      return first * second;
    case "÷":
      return second === 0 ? NaN : first / second;
    default:
      return second;
  }
}

function setError() {
  state.displayValue = "Error";
  state.firstOperand = null;
  state.operator = null;
  state.waitingForSecondOperand = true;
  state.expression = "";
  state.hasError = true;
  updateDisplay();
}

function handleOperator(nextOperator) {
  recoverFromError();

  const inputValue = Number.parseFloat(state.displayValue);

  if (state.operator && state.waitingForSecondOperand) {
    state.operator = nextOperator;
    state.expression = `${formatNumber(state.firstOperand)} ${nextOperator}`;
    updateDisplay();
    return;
  }

  if (state.firstOperand === null) {
    state.firstOperand = inputValue;
  } else if (state.operator) {
    const result = calculate(state.firstOperand, inputValue, state.operator);

    if (!Number.isFinite(result)) {
      setError();
      return;
    }

    state.displayValue = formatNumber(result);
    state.firstOperand = result;
  }

  state.operator = nextOperator;
  state.waitingForSecondOperand = true;
  state.expression = `${formatNumber(state.firstOperand)} ${nextOperator}`;
  updateDisplay();
}

function performEquals() {
  recoverFromError();

  if (!state.operator || state.firstOperand === null || state.waitingForSecondOperand) {
    return;
  }

  const secondOperand = Number.parseFloat(state.displayValue);
  const result = calculate(state.firstOperand, secondOperand, state.operator);

  if (!Number.isFinite(result)) {
    setError();
    return;
  }

  state.expression = `${formatNumber(state.firstOperand)} ${state.operator} ${formatNumber(
    secondOperand,
  )} =`;
  state.displayValue = formatNumber(result);
  state.firstOperand = null;
  state.operator = null;
  state.waitingForSecondOperand = true;
  updateDisplay();
}

function backspace() {
  recoverFromError();

  if (state.waitingForSecondOperand) {
    return;
  }

  state.displayValue =
    state.displayValue.length > 1 ? state.displayValue.slice(0, -1) : "0";
  updateDisplay();
}

function handleAction(action) {
  if (action === "clear") {
    resetCalculator();
  }

  if (action === "backspace") {
    backspace();
  }

  if (action === "decimal") {
    inputDecimal();
  }

  if (action === "equals") {
    performEquals();
  }
}

keysEl.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.dataset.number) {
    inputNumber(button.dataset.number);
    return;
  }

  if (button.dataset.operator) {
    handleOperator(button.dataset.operator);
    return;
  }

  handleAction(button.dataset.action);
});

document.addEventListener("keydown", (event) => {
  const { key } = event;

  const keyboardOperators = {
    "+": "+",
    "-": "-",
    "*": "×",
    "/": "÷",
  };

  const shiftedKeyboardOperators = {
    "8": "×",
    "=": "+",
  };

  const operator = event.shiftKey
    ? shiftedKeyboardOperators[key] || keyboardOperators[key]
    : keyboardOperators[key];

  if (operator) {
    event.preventDefault();
    handleOperator(operator);
    return;
  }

  if (/^\d$/.test(key)) {
    inputNumber(key);
    return;
  }

  if (key === ".") {
    inputDecimal();
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    performEquals();
    return;
  }

  if (key === "Backspace") {
    backspace();
    return;
  }

  if (key === "Escape") {
    resetCalculator();
  }
});

updateDisplay();
