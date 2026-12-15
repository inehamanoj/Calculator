
const currentOperandElement =
    document.getElementById("current-operand");

const previousOperandElement =
    document.getElementById("previous-operand");

let currentOperand = "0";
let previousOperand = "";
let operation = null;
let shouldResetScreen = false;


// Update the calculator display
function updateDisplay() {
    currentOperandElement.innerText = currentOperand;

    if (operation !== null) {
        previousOperandElement.innerText =
            `${previousOperand} ${getSymbol(operation)}`;
    } else {
        previousOperandElement.innerText = "";
    }
}


// Convert operator symbols for display
function getSymbol(operator) {
    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    return symbols[operator];
}


// Add a number
function appendNumber(number) {

    if (currentOperand === "Error") {
        currentOperand = "0";
    }

    if (shouldResetScreen) {
        currentOperand = number;
        shouldResetScreen = false;
        return updateDisplay();
    }

    if (currentOperand === "0") {
        currentOperand = number;
    } else {
        currentOperand += number;
    }

    updateDisplay();
}


// Add decimal point
function appendDecimal() {

    if (currentOperand === "Error") {
        currentOperand = "0";
    }

    if (shouldResetScreen) {
        currentOperand = "0";
        shouldResetScreen = false;
    }

    if (!currentOperand.includes(".")) {
        currentOperand += ".";
    }

    updateDisplay();
}


// Choose an operation
function chooseOperation(selectedOperation) {

    if (currentOperand === "Error") return;

    if (operation !== null && !shouldResetScreen) {
        calculate();
    }

    previousOperand = currentOperand;
    operation = selectedOperation;
    shouldResetScreen = true;

    updateDisplay();
}


// Perform calculation
function calculate() {

    if (operation === null || previousOperand === "") return;

    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    let result;

    switch (operation) {

        case "+":
            result = prev + current;
            break;

        case "-":
            result = prev - current;
            break;

        case "*":
            result = prev * current;
            break;

        case "/":
            if (current === 0) {
                currentOperand = "Error";
                previousOperand = "";
                operation = null;
                shouldResetScreen = true;
                return updateDisplay();
            }

            result = prev / current;
            break;
    }

    // Avoid floating-point display errors
    currentOperand = String(
        Number(result.toPrecision(12))
    );

    previousOperand = "";
    operation = null;
    shouldResetScreen = true;

    updateDisplay();
}


// Clear everything
function clearCalculator() {
    currentOperand = "0";
    previousOperand = "";
    operation = null;
    shouldResetScreen = false;

    updateDisplay();
}


// Delete last digit
function deleteNumber() {

    if (currentOperand === "Error" || shouldResetScreen) {
        currentOperand = "0";
        shouldResetScreen = false;
    } else {
        currentOperand = currentOperand.slice(0, -1);

        if (currentOperand === "" || currentOperand === "-") {
            currentOperand = "0";
        }
    }

    updateDisplay();
}


// Percentage calculation
function percentage() {

    if (currentOperand === "Error") return;

    currentOperand = String(
        parseFloat(currentOperand) / 100
    );

    shouldResetScreen = true;
    updateDisplay();
}


// Positive / Negative toggle
function toggleSign() {

    if (currentOperand === "Error") return;

    if (parseFloat(currentOperand) !== 0) {

        if (currentOperand.startsWith("-")) {
            currentOperand = currentOperand.slice(1);
        } else {
            currentOperand = "-" + currentOperand;
        }
    }

    updateDisplay();
}


// Button event listeners
document.querySelectorAll("[data-number]").forEach(button => {

    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });

});


document.querySelectorAll("[data-operation]").forEach(button => {

    button.addEventListener("click", () => {
        chooseOperation(button.dataset.operation);
    });

});


document.querySelectorAll("[data-action]").forEach(button => {

    button.addEventListener("click", () => {

        const action = button.dataset.action;

        switch (action) {

            case "clear":
                clearCalculator();
                break;

            case "delete":
                deleteNumber();
                break;

            case "decimal":
                appendDecimal();
                break;

            case "equals":
                calculate();
                break;

            case "percent":
                percentage();
                break;

            case "sign":
                toggleSign();
                break;
        }

    });

});


// Keyboard support
document.addEventListener("keydown", event => {

    if (event.key >= "0" && event.key <= "9") {
        appendNumber(event.key);
    }

    else if (event.key === ".") {
        appendDecimal();
    }

    else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperation(event.key);
    }

    else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteNumber();
    }

    else if (event.key === "Escape") {
        clearCalculator();
    }

    else if (event.key === "%") {
        percentage();
    }

});
