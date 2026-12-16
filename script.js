
let display = document.getElementById("display");

function append(value) {
    if (display.value === "Error") {
        display.value = "0";
    }

    if (display.value === "0" && value !== ".") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function deleteNumber() {
    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }
}

function calculate() {
    try {
        if (!/^[0-9+\-*/. ]+$/.test(display.value)) {
            throw new Error("Invalid");
        }

        let result = Function('"use strict"; return (' + display.value + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        display.value = String(Number(result.toFixed(8)));
    } catch {
        display.value = "Error";
    }
}
