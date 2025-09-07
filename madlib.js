const madlibResult = document.querySelector("#madlib-result");

// url
const params = new URLSearchParams(document.location.search);
const friendName = params.get("name");
const verb = params.get("verb");
const adjective = params.get("adjective");

// render Mad Lib sentence
madlibResult.textContent = `${friendName} ${verb} ${adjective}.`;
