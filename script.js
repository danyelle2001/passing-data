// Grab DOM elements
const nameForm = document.querySelector("#name-form");
const userInput = document.querySelector("#user-input");
const computerResponse = document.querySelector("#computer-response");

// Array of enemies
const enemies = ["Voldemort", "Joker", "Thanos", "Darth Vader", "Adam"];

// Event listener
nameForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const userName = userInput.value.trim();
    const normalizedUserName = userName.toLowerCase();
    const isEnemy = enemies.some(enemy => enemy.toLowerCase() === normalizedUserName);

    if (isEnemy) {
        computerResponse.textContent = "Go away!";
        computerResponse.style.color = "red";
    } else {
        // Redirect to greeting page with name in URL
        document.location = `/greeting.html?name=${encodeURIComponent(userName)}`;
    }

    userInput.value = "";
});
