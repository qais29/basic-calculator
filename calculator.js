const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");


let currentInput = "";


buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;


    if (value === "AC") {
      currentInput = "";
      display.value = "0";
    }
    else if (value === "DEL") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput || "0";
    }
    else if (value === "=") {
      try {
        currentInput = eval(currentInput.replace(/%/g, "/100"));
        display.value = currentInput;
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    }
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});
