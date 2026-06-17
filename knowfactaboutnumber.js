let userInputEl = document.getElementById("userInput");
let factEl = document.getElementById("fact");
let spinnerEl = document.getElementById("spinner");


function displayFact(event) {

    let userInputValue = userInputEl.value;
    if (userInputValue !== "" && event.key === "Enter") {
        spinnerEl.classList.remove("d-none");
        let option = {
            method: "GET"
        };
        let url = "https://apis.ccbp.in/numbers-fact?number=" + userInputValue;
        fetch(url, option)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                spinnerEl.classList.add("d-none");
                factEl.textContent = jsonData.fact;
            })
    } else if (userInputValue === "" && event.key === "Enter") {
        alert("enter a number");
    }
}



userInputEl.addEventListener("keydown", displayFact);