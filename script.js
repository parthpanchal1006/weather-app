const cityinput = document.querySelector(".city-input");
const searchbtn = document.querySelector(".search-btn");

const weatherInfoSection = document.querySelector(".weather-info");
const notFoundSection = document.querySelector(".not-found");
const searchCitySection = document.querySelector(".search-city");

const countryTxt = document.querySelector(".country-txt");
const tempTxt = document.querySelector(".temp-txt");
const conditionTxt = document.querySelector(".condition-txt");
const humidityvalueTxt = document.querySelector(".Humidity-value-txt");
const windvalue = document.querySelector(".wind-value-txt");
const weatherSummaryImg = document.querySelector(".weather-summary-img");
const currentDateTxt = document.querySelector(".current-date-txt");
const forecastItemscontainer = document.querySelector(".forecast-items-container");

const apikey = "c9d8650f1e62e7ec575124b3f87ba517"; // 🔥 replace with your key

// 🔍 Search button
searchbtn.addEventListener("click", () => {
  if (cityinput.value.trim() !== "") {
    updateweatherInfo(cityinput.value);
    cityinput.value = "";
    cityinput.blur();
  }
});

// ⌨️ Enter key
cityinput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && cityinput.value.trim() !== "") {
    updateweatherInfo(cityinput.value);
    cityinput.value = "";
    cityinput.blur();
  }
});

// 🌐 Fetch API (FIXED NAME)
async function getFetchData(endPoint, city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apikey}&units=metric`;

  const response = await fetch(apiUrl);
  return response.json();
}

// 🌤️ Weather Icon
function getweaatherIcon(id) {
  if (id <= 232) return "thunderstorm.svg";
  if (id <= 321) return "drizzle.svg";
  if (id <= 531) return "rain.svg";
  if (id <= 622) return "snow.svg";
  if (id <= 781) return "atmosphere.svg";
  if (id === 800) return "clear.svg";
  return "clouds.svg";
}

// 📅 Date
function getCurrentDate() {
  const currentDate = new Date();
  return currentDate.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
}

// 🌍 Main Weather
async function updateweatherInfo(city) {
  const weatherData = await getFetchData("weather", city);

  if (weatherData.cod != 200) {
    showDisplaySection(notFoundSection);
    return;
  }

  const {
    name,
    main: { temp, humidity },
    weather: [{ id, main }],
    wind: { speed },
  } = weatherData;

  countryTxt.textContent = name;
  tempTxt.textContent = Math.round(temp) + " °C";
  conditionTxt.textContent = main;
  humidityvalueTxt.textContent = humidity + " %";
  windvalue.textContent = speed + " m/s";
  currentDateTxt.textContent = getCurrentDate();

  weatherSummaryImg.src = `assets/weather/${getweaatherIcon(id)}`;

  await updateForecastsInfo(city);

  showDisplaySection(weatherInfoSection);
}

// 📊 Forecast (FIXED ERROR HERE)
async function updateForecastsInfo(city) {
  const forecastsData = await getFetchData("forecast", city);

  const timeTaken = "12:00:00";
  const todayDate = new Date().toISOString().split("T")[0];

  forecastItemscontainer.innerHTML = "";

  forecastsData.list.forEach((forecastweather) => {
    if (
      forecastweather.dt_txt.includes(timeTaken) &&
      !forecastweather.dt_txt.includes(todayDate)
    ) {
      updateForecastitem(forecastweather);
    }
  });
}

// 📦 Forecast Item (FIXED HTML INSERT)
function updateForecastitem(weatherData) {
  const {
    dt_txt,
    weather: [{ id }],
    main: { temp },
  } = weatherData;

  const date = new Date(dt_txt).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
  });

  const forecastItem = `
    <div class="forecast-item">
      <h5 class="forecast-item-date regular-txt">${date}</h5>
      <img src="assets/weather/${getweaatherIcon(id)}" class="forecast-item-img"/>
      <h5 class="forecast-item-temp">${Math.round(temp)} °C</h5>
    </div>
  `;

  forecastItemscontainer.insertAdjacentHTML("beforeend", forecastItem);
}

// 🔄 Show Section
function showDisplaySection(section) {
  [weatherInfoSection, searchCitySection, notFoundSection].forEach(
    (sec) => (sec.style.display = "none")
  );

  section.style.display = "flex";
}