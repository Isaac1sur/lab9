const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let selectedOperator = null;
let storedOperand = null;

// Función para actualizar la pantalla
function updateDisplay(value) {
  display.value = String(value);
}

// Función para realizar los cálculos
function calculate() {
  if (selectedOperator === null || currentInput === "" || storedOperand === null) {
    return;
  }

  const firstOperand = Number(storedOperand);
  const secondOperand = Number(currentInput);
  let result = 0;

  if (selectedOperator === "+") result = firstOperand + secondOperand;
  else if (selectedOperator === "-") result = firstOperand - secondOperand;
  else if (selectedOperator === "*") result = firstOperand * secondOperand;
  else if (selectedOperator === "/") result = firstOperand / secondOperand;

  currentInput = String(result);
  selectedOperator = null;
  storedOperand = null;
  updateDisplay(currentInput);
}

// Manejo de eventos de los botones
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    // Calcular
    if (value === "=") {
      calculate();
      return;
    }

    // Limpiar todo
    if (value === "C") {
      currentInput = "";
      selectedOperator = null;
      storedOperand = null;
      updateDisplay("0");
      return;
    }

    // Retroceder (borrar un dígito)
    if (value === "Back") {
      currentInput = currentInput.slice(0, -1);
      updateDisplay(currentInput || "0");
      return;
    }

    // Operadores
    if (["+", "-", "*", "/"].includes(value)) {
      if (currentInput === "") return;
      storedOperand = currentInput;
      selectedOperator = value;
      currentInput = "";
      updateDisplay("0");
      return;
    }

    // Punto decimal
    if (value === ".") {
      if (!currentInput.includes(".")) {
        currentInput = currentInput === "" ? "0." : currentInput + ".";
        updateDisplay(currentInput);
      }
      return;
    }

    // Números
    currentInput += value;
    updateDisplay(currentInput);
  });
});
