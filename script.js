function changeColor() {

    const button = document.getElementById("colorBtn");

    if (button.style.backgroundColor === "green") {
        button.style.backgroundColor = "#007bff";
    } else {
        button.style.backgroundColor = "green";
    }
}

function showGreeting() {

    const hour = new Date().getHours();

    if (hour < 12) {
        alert("Good Morning!");
    }
    else if (hour < 18) {
        alert("Good Afternoon!");
    }
    else {
        alert("Good Evening!");
    }
}

function addNumbers() {

    const num1 = Number(document.getElementById("num1").value);

    const num2 = Number(document.getElementById("num2").value);

    const result = num1 + num2;

    document.getElementById("result").innerText =
        "Result: " + result;
}