const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
let currentInput = "";

function calculate(value) {
  if (value === "C") {
    currentInput = "";
    display.value = "";
  } else if (value === "=") {
    try {
      currentInput = eval(currentInput).toString();
      display.value = currentInput;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  } else {
    currentInput += value;
    display.value = currentInput;
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    calculate(button.textContent);
  });
});

document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || ["+", "-", "*", "/"].includes(e.key)) {
    currentInput += e.key;
    display.value = currentInput;
  } else if (e.key === "Enter") {
    calculate("=");
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (e.key === "Escape") {
    calculate("C");
  }
});
