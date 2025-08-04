function add (a,b) {
    return a + b;
}

function subtract (a, b) {
    return a - b;
}

function divide (a, b) {
    if (b==0) {
        handleDivisionByZero();
        return;
    }

    return a / b;
}

function multiply (a, b) {
    return a * b;
}

let operator, operand1, operand2;

function operate (operator, operand1, operand2) {
    switch (operator) {
        case `+`:
            add(operand1, operand2);
            break;
        case `-`:
            subtract(operand1, operand2);
            break;
        case `*`:
            multiply(operand1, operand2);
            break;
        case `/`:
            divide(operand1, operand2);
            break;
    }
}

let digitButtons = document.querySelectorAll("#digits > button");

let calcDisplay = document.querySelector("#display");

for (let i = 0; i < digitButtons.length; i++) {
    digitButtons[i].addEventListener("click", (e) => {
        calcDisplay.textContent += e.target.textContent;
        console.log("yay");
    })
}

let clearButton = document.querySelector(`#clear`);

clearButton.addEventListener("click", () => calcDisplay.textContent = ``);