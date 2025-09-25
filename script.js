const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let resultDisplayed = false;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const action = button.getAttribute('data-action');

    if (action === 'clear') {
      currentInput = '';
      display.value = '';
    } else if (action === 'delete') {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } else if (action === '=') {
      try {
        display.value = eval(currentInput);
        currentInput = display.value;
        resultDisplayed = true;
      } catch {
        display.value = "Error";
        currentInput = '';
      }
    } else {
      if (resultDisplayed) {
        if (['+', '-', '*', '/'].includes(action)) {
          resultDisplayed = false;
        } else {
          currentInput = '';
          resultDisplayed = false;
        }
      }
      currentInput += action;
      display.value = currentInput;
    }
  });
});
