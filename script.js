
function calculate(operator) {

    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;

    const resultBox = document.getElementById("result");

    if (first === "" || second === "") {
        resultBox.textContent = "Please enter both numbers.";
        return;
    }

    const a = Number(first);
    const b = Number(second);

    let result;

    if (operator === "+") {
        result = a + b;
    }
    else if (operator === "-") {
        result = a - b;
    }
    else if (operator === "*") {
        result = a * b;
    }
    else if (operator === "/") {

        if (b === 0) {
            resultBox.textContent = "Cannot divide by zero.";
            return;
        }

        result = a / b;
    }

    resultBox.textContent = "Result: " + result;
}
