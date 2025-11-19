// your code goes here
const apiKey = "593de765f90d8a8a0c7b5d3e9d42e73e" // Replace with your OpenWeatherMap API Key

const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const todayWeather = document.getElementById('todayWeather');

searchBtn.addEventListener('click', fetchWeather);

function fetchWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    todayWeather.innerHTML = "<p style='color:#ffb3b3;'>Please enter a city name.</p>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(resp => resp.json())
    .then(data => {
      if (data.cod !== 200) {
        todayWeather.innerHTML = "<p style='color:#ffb3b3;'>City not found. Try again.</p>";
        return;
      }
      // Weather details
      const weatherHtml = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p style="font-size:1.3em">${Math.round(data.main.temp)}&deg;C - ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}% | Wind: ${data.wind.speed} m/s</p>
        <img src="<https://openweathermap.org/img/wn/${data.weather>[0].icon}@2x.png" alt="${data.weather[0].main}">
      `;
      todayWeather.innerHTML = weatherHtml;
    })
    .catch(() => {
      todayWeather.innerHTML = "<p style='color:#ffb3b3;'>Error fetching weather data.</p>";
    });
}

// Optional: Also allow Enter key to search
cityInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') fetchWeather();
});
