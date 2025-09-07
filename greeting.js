// greet the user
const friendGreeting = document.querySelector("#friend-greeting");

// url name param
const params = new URLSearchParams(document.location.search);
const friendName = params.get("name");

friendGreeting.textContent = `Welcome, ${friendName}!`;

// mad lib
const madlibForm = document.querySelector("#madlib-form");
madlibForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const verb = document.querySelector("#verb").value.trim();
    const adjective = document.querySelector("#adjective").value.trim();

    // Redirect to madlib.html with parameters
    document.location = `/madlib.html?name=${encodeURIComponent(friendName)}&verb=${encodeURIComponent(verb)}&adjective=${encodeURIComponent(adjective)}`;
});
