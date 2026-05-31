// Button Color Change

function changeColor() {

    const button = document.getElementById("colorBtn");

    if(button.style.backgroundColor === "green"){
        button.style.backgroundColor = "#667eea";
    }
    else{
        button.style.backgroundColor = "green";
    }
}


// Greeting Popup

function showGreeting() {

    const hour = new Date().getHours();

    let greetingMessage = "";

    if(hour >= 5 && hour < 12){
        greetingMessage = "🌞 Good Morning!";
    }
    else if(hour >= 12 && hour < 17){
        greetingMessage = "☀️ Good Afternoon!";
    }
    else if(hour >= 17 && hour < 21){
        greetingMessage = "🌆 Good Evening!";
    }
    else{
        greetingMessage = "🌙 Good Night!";
    }

    document.getElementById("greetingText").innerText = greetingMessage;

    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}


// Calculator

function addNumbers() {

    const num1 = Number(document.getElementById("num1").value);

    const num2 = Number(document.getElementById("num2").value);

    const result = num1 + num2;

    document.getElementById("result").innerText =
        "Result: " + result;
}