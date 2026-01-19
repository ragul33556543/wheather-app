function getWeather() {
  const city = document.getElementById("city").value;


  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)
    .then(res => res.json())
    .then(locationData => {

      if (!locationData.results) {
        document.getElementById("weatherResult").innerHTML = "City not found 😢";
        return;
      }

      const lat = locationData.results[0].latitude;
      const lon = locationData.results[0].longitude;

     
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
        .then(res => res.json())
        .then(weatherData => {

          const weather = weatherData.current_weather;

          document.getElementById("weatherResult").innerHTML = `
            <h3>${city.toUpperCase()}</h3>
            <p>🌡 Temperature: ${weather.temperature} °C</p>
            <p>🌬 Wind Speed: ${weather.windspeed} km/h</p>
            <p>🧭 Wind Direction: ${weather.winddirection}°</p>
            <p>⏱ Time: ${weather.time}</p>
          `;
        });
    });
}