function fetchWeather() {
    const city = document.getElementById("cityInput").value;
    fetch("/get_weather", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ city: city })
    })
    .then(response => response.json())
    .then(data => {
        const resultDiv = document.getElementById("weatherResult");
        if (data.error) {
            resultDiv.innerHTML = `<p>${data.error}</p>`;
        } else {
            resultDiv.innerHTML = `
                <h2>${data.city}</h2>
                <p>${data.description}</p>
                <p>Temperature: ${data.temperature} °C</p>
                <img src="http://openweathermap.org/img/wn/${data.icon}@2x.png">
            `;
        }
    })
    .catch(error => console.error("Error:", error));
}
