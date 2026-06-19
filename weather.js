const API_KEY = "e60557cce7cbeb9ef373ce5a55b052fb";

const searchInput = document.querySelector(".input-search input");
const searchBtn = document.querySelector(".search-icon");

const locationName = document.querySelector(".w-place");
const weatherDate = document.querySelector(".w-date");
const currentTemp = document.querySelector(".maxelo-header");
const weatherCondition = document.querySelector(".maxelo-vito");
const tempRange = document.querySelector(".maxelo-info");

const clothingAdvice = document.querySelectorAll(".wear-results")[1];
const umbrellaAdvice = document.querySelectorAll(".wear-results")[0];

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    );

    const data = await response.json();

    if (data.cod != 200) {
      alert("City not found");
      return;
    }

    locationName.textContent = `${data.name}, ${data.sys.country}`;

    currentTemp.textContent = `${Math.round(data.main.temp)} ℃`;

    weatherCondition.textContent = data.weather[0].description;

    updateWeatherIcon(
      data.weather[0].main,
      data.weather[0].description,
      data.main.temp,
    );

    renderHourlyForecast(data);

    const forecastResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`,
    );

    const forecastData = await forecastResponse.json();

    renderWeeklyForecast(forecastData);

    tempRange.textContent = `${Math.round(data.main.temp_max)}° / ${Math.round(
      data.main.temp_min,
    )}°`;

    updateAdvice(data.main.temp);

    updateHumidity(data.main.humidity);

    updateWind(data.wind);

    updateDateTime();
  } catch (error) {
    console.error(error);
    alert("Unable to load weather data");
  }
}

function updateAdvice(temp) {
  if (temp < 15) {
    clothingAdvice.textContent = "Warm Jacket";
    umbrellaAdvice.textContent = "Optional";
  } else if (temp < 25) {
    clothingAdvice.textContent = "Light Jacket";
    umbrellaAdvice.textContent = "No Need";
  } else {
    clothingAdvice.textContent = "Light Clothing";
    umbrellaAdvice.textContent = "Recommended";
  }
}

function updateHumidity(humidity) {
  const humidityValue = document.querySelector(".humidity-value");

  if (humidityValue) {
    humidityValue.textContent = `${humidity}%`;
  }
}

function updateWind(wind) {
  const windInfo = document.querySelectorAll(".weather-speed span");

  if (windInfo.length >= 2) {
    windInfo[0].textContent = getWindDirection(wind.deg);
    windInfo[1].textContent = ` ${Math.round(wind.speed * 3.6)} km/h`;
  }
}

function getWindDirection(deg) {
  const directions = [
    "North",
    "North-East",
    "East",
    "South-East",
    "South",
    "South-West",
    "West",
    "North-West",
  ];

  return directions[Math.round(deg / 45) % 8];
}

function updateDateTime() {
  const now = new Date();

  const dateOptions = {
    weekday: "long",
    day: "numeric",
    month: "long",
  };

  document.querySelector(".w-date").textContent = now.toLocaleDateString(
    "en-US",
    dateOptions,
  );

  document.querySelector(".w-time").textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();

  if (city) {
    getWeather(city);
  }
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = searchInput.value.trim();

    if (city) {
      getWeather(city);
    }
  }
});

getWeather("Johannesburg");

setInterval(updateDateTime, 1000);

//

function updateWeatherIcon(weatherMain, weatherDescription, temp) {
  const weatherIcon = document.querySelector(".weather-icons-change");

  if (!weatherIcon) return;

  const main = weatherMain.toLowerCase();
  const desc = weatherDescription.toLowerCase();

  let icon = "sunny.svg";

  if (main === "clear") {
    icon = "sunny.svg";
  } else if (main === "clouds") {
    if (desc.includes("overcast")) {
      icon = "overcast.svg";
    } else {
      icon = "partly-cloudy.svg";
    }
  } else if (main === "rain") {
    if (desc.includes("light")) {
      icon = "light-rain.svg";
    } else if (desc.includes("moderate")) {
      icon = "moderate-rain.svg";
    } else if (desc.includes("heavy")) {
      icon = "heavy-rain.svg";
    } else {
      icon = "shower.svg";
    }
  } else if (main === "drizzle") {
    icon = "shower.svg";
  } else if (main === "thunderstorm") {
    icon = "thundershower.svg";
  } else if (main === "snow") {
    if (desc.includes("light")) {
      icon = "light-snow.svg";
    } else if (desc.includes("heavy")) {
      icon = "night-snow.svg";
    } else {
      icon = "moderate-snow.svg";
    }
  } else if (main === "mist" || main === "fog" || desc.includes("fog")) {
    icon = "foggy.svg";
  } else if (main === "haze" || desc.includes("haze")) {
    icon = "haze.svg";
  } else if (desc.includes("dust") || desc.includes("sand")) {
    icon = "dustorm.svg";
  } else if (temp <= 5) {
    icon = "cold.svg";
  } else if (temp >= 35) {
    icon = "hot.svg";
  }

  weatherIcon.src = `images/Icons/weather-icons/${icon}`;

  console.log("Weather:", main);
  console.log("Description:", desc);
  console.log("Icon:", icon);
}
///

function getWeatherIcon(weatherMain) {
  const condition = weatherMain.toLowerCase();

  if (condition === "clear") return "sunny.svg";

  if (condition === "clouds") return "partly-cloudy.svg";

  if (condition === "rain") return "light-rain.svg";

  if (condition === "drizzle") return "shower.svg";

  if (condition === "thunderstorm") return "thundershower.svg";

  if (condition === "snow") return "light-snow.svg";

  if (condition === "mist" || condition === "fog" || condition === "haze") {
    return "foggy.svg";
  }

  return "sunny.svg";
}

function renderHourlyForecast(data) {
  const container = document.getElementById("hourlyForecast");

  container.innerHTML = "";

  const currentHour = new Date().getHours();

  for (let i = currentHour; i <= 22; i++) {
    const temp = Math.round(data.main.temp);

    const icon = getWeatherIcon(data.weather[0].main);

    const card = document.createElement("div");

    card.className = "weather-middle-card";

    card.innerHTML = `
            <div class="card-time">
                ${String(i).padStart(2, "0")}:00
            </div>

            <div class="card-temp">

                <div class="temp-icon">
                    <img
                    src="images/Icons/weather-icons/${icon}"
                    alt="">
                </div>

                <div class="temp-low">
                    ${temp}<span>°</span>
                </div>

            </div>
        `;

    container.appendChild(card);
  }
}

//

function getWeeklyWeatherIcon(weatherMain) {
  const condition = weatherMain.toLowerCase();

  switch (condition) {
    case "clear":
      return "sunny.svg";

    case "clouds":
      return "partly-cloudy.svg";

    case "rain":
      return "light-rain.svg";

    case "drizzle":
      return "shower.svg";

    case "thunderstorm":
      return "thundershower.svg";

    case "snow":
      return "light-snow.svg";

    case "mist":
    case "fog":
    case "haze":
      return "foggy.svg";

    default:
      return "sunny.svg";
  }
}

function renderWeeklyForecast(forecastData) {
  const container = document.getElementById("weeklyForecast");

  container.innerHTML = "";

  const days = {};

  forecastData.list.forEach((item) => {
    const date = new Date(item.dt * 1000);

    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });

    if (!days[dayName]) {
      days[dayName] = item;
    }
  });

  const orderedDays = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

  orderedDays.forEach((day) => {
    if (!days[day]) return;

    const forecast = days[day];

    const icon = getWeeklyWeatherIcon(forecast.weather[0].main);

    const maxTemp = Math.round(forecast.main.temp_max);

    const minTemp = Math.round(forecast.main.temp_min);

    const card = document.createElement("div");

    card.className = "weather-bottom-card";

    card.innerHTML = `
            <div class="card-date">
                ${day}
            </div>

            <div class="card-bottom-temp">
                <div class="temp-icon">
                    <img
                    src="images/Icons/weather-icons/${icon}"
                    alt="">
                </div>
                <div class="temp-bottom-low">
                    ${maxTemp}<span>°</span>
                    /
                    ${minTemp}<span>°</span>
                </div>
            </div>
        `;

    container.appendChild(card);
  });
}
