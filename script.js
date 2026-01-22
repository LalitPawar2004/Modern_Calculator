document.addEventListener("DOMContentLoaded", function () {
  // DOM elements
  const calculationElement = document.getElementById("calculation");
  const resultElement = document.getElementById("result");
  const themeToggle = document.getElementById("themeToggle");
  const buttons = document.querySelectorAll(".calculator-button");

  // Calculator state
  let currentInput = "0";
  let calculation = "";
  let result = null;
  let lastOperator = null;
  let waitingForOperand = false;

  // Format number for display - FIXED
  function formatNumber(num) {
    // If it's a string (like when we have a decimal point), return as is
    if (typeof num === "string" && num.includes(".")) {
      return num;
    }

    // Otherwise format as a number
    const number = parseFloat(num);
    return Number(number).toLocaleString(undefined, {
      maximumFractionDigits: 10,
    });
  }

  // Update display
  function updateDisplay() {
    resultElement.textContent = formatNumber(currentInput);
    calculationElement.textContent = calculation;
  }

  // Reset calculator
  function clearCalculator() {
    currentInput = "0";
    calculation = "";
    result = null;
    lastOperator = null;
    waitingForOperand = false;
    updateDisplay();
  }

  // Handle number input
  function inputNumber(number) {
    if (waitingForOperand) {
      currentInput = number;
      waitingForOperand = false;
    } else {
      currentInput = currentInput === "0" ? number : currentInput + number;
    }
    updateDisplay();
  }

  // Handle decimal point - FIXED
  function inputDecimal() {
    if (waitingForOperand) {
      currentInput = "0.";
      waitingForOperand = false;
    } else if (!currentInput.includes(".")) {
      currentInput += ".";
    }
    updateDisplay();
  }

  // Handle operator input
  function handleOperator(operator) {
    const inputValue = parseFloat(currentInput);

    if (result === null) {
      result = inputValue;
    } else if (lastOperator && !waitingForOperand) {
      result = calculate(result, inputValue, lastOperator);
      currentInput = String(result);
      updateDisplay();
    }

    waitingForOperand = true;
    lastOperator = operator;

    // Update calculation string
    if (calculation === "") {
      calculation = `${formatNumber(inputValue)} ${operator} `;
    } else {
      calculation = `${calculation} ${formatNumber(inputValue)} ${operator} `;
    }

    updateDisplay();
  }

  // Perform calculation
  function calculate(a, b, operator) {
    switch (operator) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "×":
        return a * b;
      case "÷":
        if (b === 0) return "Error";
        return a / b;
      default:
        return b;
    }
  }

  // Handle equals button
  function performCalculation() {
    const inputValue = parseFloat(currentInput);

    if (lastOperator && !waitingForOperand) {
      result = calculate(result, inputValue, lastOperator);
      calculation = `${calculation} ${formatNumber(inputValue)} =`;
      currentInput = String(result);
      lastOperator = null;
      waitingForOperand = true;
      updateDisplay();
    }
  }

  // Handle backspace
  function handleBackspace() {
    if (currentInput.length === 1) {
      currentInput = "0";
    } else {
      currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
  }

  // Add event listeners to buttons
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("number")) {
        inputNumber(button.getAttribute("data-number"));
      } else if (button.classList.contains("decimal")) {
        inputDecimal();
      } else if (button.classList.contains("operator")) {
        handleOperator(button.getAttribute("data-operator"));
      } else if (button.classList.contains("equals")) {
        performCalculation();
      } else if (button.classList.contains("clear")) {
        clearCalculator();
      } else if (button.classList.contains("backspace")) {
        handleBackspace();
      }
    });
  });

  // Theme toggle functionality
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      themeToggle.setAttribute("aria-label", "Toggle light mode");
    } else {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      themeToggle.setAttribute("aria-label", "Toggle dark mode");
    }
  });

  // Keyboard support
  document.addEventListener("keydown", (event) => {
    if (/[0-9]/.test(event.key)) {
      inputNumber(event.key);
    } else if (event.key === ".") {
      inputDecimal();
    } else if (event.key === "+" || event.key === "-") {
      handleOperator(event.key);
    } else if (event.key === "*") {
      handleOperator("×");
    } else if (event.key === "/") {
      handleOperator("÷");
    } else if (event.key === "Enter" || event.key === "=") {
      performCalculation();
    } else if (event.key === "Escape") {
      clearCalculator();
    } else if (event.key === "Backspace") {
      handleBackspace();
    }
  });

  // Initialize calculator
  clearCalculator();
});
