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
            return add(operand1, operand2);
        case `-`:
            return subtract(operand1, operand2);
        case `*`:
            return multiply(operand1, operand2);
        case `/`:
            return divide(operand1, operand2);
    }
}

let digitButtons = document.querySelectorAll("#digits > button");

let calcDisplay = document.querySelector("#display");
let secondaryDisplay = document.querySelector("#secondaryDisplay");


for (let i = 0; i < digitButtons.length; i++) {
    digitButtons[i].addEventListener("click", (e) => {
        calcDisplay.textContent += e.target.textContent;
        calcDisplayActive = true;
    })
}

let calcDisplayActive = false;
let secondaryDisplayActive = false;

let clearButton = document.querySelector(`#clear`);

clearButton.addEventListener("click", () => {
    calcDisplay.textContent = ``;
    secondaryDisplay.textContent = ``;
    calcDisplayActive = false;
    secondaryDisplayActive = false;
});

let operatorButtons = document.querySelectorAll("#operators > button");

let currentOperator = "";

let currentOperand;


for (let i = 0; i < operatorButtons.length; i++) {
    operatorButtons[i].addEventListener("click", () => {
        if (calcDisplayActive) {
            if(secondaryDisplayActive) {
                return;
            }

            if (!secondaryDisplayActive) {
                currentOperand = calcDisplay.textContent;
            }

            currentOperator = operatorButtons[i].textContent;
            
            secondaryDisplay.textContent = `${currentOperand} 
            ${currentOperator} `;

            secondaryDisplayActive = true;

            calcDisplay.textContent = '';

            calcDisplayActive = false;

            console.log("ayo");
        }
    })
}

let equalButton = document.querySelector("#equal");

equalButton.addEventListener("click", () => {
    if(calcDisplayActive && secondaryDisplayActive) {
        calcDisplay.textContent = 
        operate(currentOperator, currentOperand, calcDisplay.textContent);

        secondaryDisplay.textContent = '';
        secondaryDisplayActive = false;
    }
})