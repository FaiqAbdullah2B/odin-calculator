function add (a,b) {
    return a + b;
}

function subtract (a, b) {
    return a - b;
}

let calcDisplay = document.querySelector("#display");


function divide (a, b) {
    if (b==0) {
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
let currentOperand = '';
let currentOperator = "";

let secondaryDisplay = document.querySelector("#secondaryDisplay");

let resultDisplayed = false;

for (let i = 0; i < digitButtons.length; i++) {
    digitButtons[i].addEventListener("click", (e) => {
        if (resultDisplayed) {
            resultDisplayed = false;
            currentOperand = '';
        }
        currentOperand += e.target.textContent;
        calcDisplay.textContent = currentOperand;
        calcDisplayActive = true;
    })
}

let calcDisplayActive = false;
let secondaryDisplayActive = false;

let clearButton = document.querySelector(`#clear`);

function clear() {
    currentOperand = '';
    currentOperator = ``;
    calcDisplay.textContent = ``;
    secondaryDisplay.textContent = ``;
    calcDisplayActive = false;
    secondaryDisplayActive = false;
}

clearButton.addEventListener("click", clear);

let operatorButtons = document.querySelectorAll("#operators > button");
let previousOperand;

function operatorPressed() {
    
}

for (let i = 0; i < operatorButtons.length; i++) {
    operatorButtons[i].addEventListener("click", () => {
        if (calcDisplayActive) {
            if(secondaryDisplayActive) {
                calculate();
                previousOperand = currentOperand;
            }

            currentOperator = operatorButtons[i].textContent;
            
            previousOperand = currentOperand

            currentOperand = '';

            secondaryDisplay.textContent = `${previousOperand} 
            ${currentOperator}`;

            secondaryDisplayActive = true;

            calcDisplay.textContent = '';

            calcDisplayActive = false;

        } else { 
            currentOperator = operatorButtons[i].textContent;

            secondaryDisplay.textContent = `${previousOperand} 
            ${currentOperator}`;

        }
    })
}



let equalButton = document.querySelector("#equal");

function calculate() {
        if(calcDisplayActive && secondaryDisplayActive) {

        if(currentOperator == '/' && currentOperand == '0') {
            currentOperand = '';
            calcDisplay.textContent = 'Math Err';
        } else {
            currentOperand = 
            operate(currentOperator, Number(previousOperand), Number(currentOperand));
            
            calcDisplay.textContent = currentOperand;
        }

        currentOperator = '';
        secondaryDisplay.textContent = '';
        secondaryDisplayActive = false;
        resultDisplayed = true;
    }
}

equalButton.addEventListener("click", calculate);

let backSpace = document.querySelector("#backspace");

backSpace.addEventListener("click", () => {
    if(resultDisplayed){
        clear();
        return;
    }
    currentOperand = currentOperand.slice(0,-1);
    calcDisplay.textContent = currentOperand;
    if(currentOperand == '') {
        calcDisplayActive = false;
    }
})


let decimalButton = document.querySelector("#decimalPoint");

decimalButton.addEventListener("click", () => {

    if (currentOperand == '' || resultDisplayed) {
        currentOperand = "0.";
        calcDisplay.textContent = currentOperand;
        resultDisplayed = false;
        return;
    }

    if (!currentOperand.includes(".")) {
        currentOperand += ".";
        calcDisplay.textContent = currentOperand;
    }
})

document.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") {
        if (resultDisplayed) {
            resultDisplayed = false;
            currentOperand = '';
        }
        currentOperand += e.key;
        calcDisplay.textContent = currentOperand;
        calcDisplayActive = true;
        return;
    }

    if (e.key == "=" || e.key == "Enter") {
        calculate();
        return;
    }

    if (e.key == "+" || e.key == "-" || e.key == "*" || e.key == "/") {
        if (calcDisplayActive) {
            if(secondaryDisplayActive) {
                calculate();
                previousOperand = currentOperand;
            }

            currentOperator = e.key;
            
            previousOperand = currentOperand

            currentOperand = '';

            secondaryDisplay.textContent = `${previousOperand} 
            ${currentOperator}`;

            secondaryDisplayActive = true;

            calcDisplay.textContent = '';

            calcDisplayActive = false;

        } else { 
            currentOperator = e.key;

            secondaryDisplay.textContent = `${previousOperand} 
            ${currentOperator}`;

        }

        return;
    }

    if (e.key == "." ) {
        if (currentOperand == '' || resultDisplayed) {
            currentOperand = "0.";
            calcDisplay.textContent = currentOperand;
            resultDisplayed = false;
            return;
        }

        if (!currentOperand.includes(".")) {
            currentOperand += ".";
            calcDisplay.textContent = currentOperand;
        }
    }

    if (e.key == "Backspace") {
        if(resultDisplayed){
            clear();
            return;
        }
        currentOperand = currentOperand.slice(0,-1);
        calcDisplay.textContent = currentOperand;
        if(currentOperand == '') {
            calcDisplayActive = false;
        }
        return;
    }

    if (e.key == "Escape") {
        clear();
    }

})