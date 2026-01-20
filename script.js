let display = document.getElementById("display");

function inputValue(value) {
  display.value += value;
  // .value holds the text from html otherwise it wil read object
  // display.value = display.value + value;
}
function clearDisplay() {
  display.value = "";
}

function calculate() {
  display.value = eval(display.value);
}
