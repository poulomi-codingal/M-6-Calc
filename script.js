let display = document.getElementById("display");

// Button input
function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    }
    catch {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", function (event) {
    if ("0123456789+-*/.%()".includes(event.key)) {
        appendValue(event.key);
    }
    else if (event.key === "Enter") {
        calculate();
    }
    else if (event.key === "Backspace") {
        deleteLast();
    }
    else if (event.key === "Escape") {
        clearDisplay();
    }
});

// Dark mode toggle
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
