let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
let locationWeather = {};
let todayWeather = {};
let tomWeather = {};
let afterTomWeather = {};
let rowData = document.getElementById("row-data");
let searchInput = document.getElementById("search-input");

async function getWeather(city) {
  let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=32f9f2dd0f7748d68ae110951252210&q=${city}&days=3`)
  let data = await response.json();
  locationWeather = data.location;
  todayWeather = data.forecast.forecastday[0]
  tomWeather = data.forecast.forecastday[1]
  afterTomWeather = data.forecast.forecastday[2]
  console.log(locationWeather)
  console.log(todayWeather)
  console.log(tomWeather)
  console.log(afterTomWeather)

  displayWeatherData()
}

// init function to get user location and call getWeather
function init() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeather(`${lat},${lon}`);
      },
      error => {
        console.warn("Geolocation error:", error);
        getWeather("cairo");
      },
    );
  } else {
    getWeather("cairo");
  }
}

init();

function displayWeatherData() {
  rowData.innerHTML = `
 
            <div class="col-lg-4 main-card">
              <div class="head">
                <p>${days[new Date(todayWeather.date).getDay()]}</p>
                <p>${new Date(todayWeather.date).getDate()} ${months[new Date(todayWeather.date).getMonth()]}</p>
              </div>
              <div class="body">
                <p class="city">${locationWeather.name}</p>
                <p class="degree">${todayWeather.day.maxtemp_c}<sup>o</sup>C</p>
                <img src="${todayWeather.day.condition.icon}" alt="weather image" />
              </div>
              <div class="custom">${todayWeather.day.condition.text}</div>
              <div class="footer">
                <span>
                  <img src="./images/icon-umberella@2x.png" />
                  ${todayWeather.day.maxwind_mph}%
                </span>
                <span>
                  <img src="./images/icon-wind@2x.png" />
                  ${todayWeather.day.maxwind_kph} kph
                </span>
                <span>
                  <img src="./images/icon-compass@2x.png" />
                  East
                </span>
              </div>
            </div>

            <div class="col-lg-4 sub-card">
              <div class="head">
                <p>${days[new Date(tomWeather.date).getDay()]}</p>
              </div>
              <div class="body">
                <img src="${todayWeather.day.condition.icon}" />
                <p class="degree">${todayWeather.day.maxtemp_c}<sup>o</sup>C</p>
                <p class="sub-degree">${todayWeather.day.mintemp_c}<sup>o</sup></p>
                <p class="custom">${todayWeather.day.condition.text}</p>
              </div>
            </div>

            <div class="col-lg-4 sub-card last">
              <div class="head">
                <p>${days[new Date(afterTomWeather.date).getDay()]}</p>
              </div>
              <div class="body">
                <img src="${afterTomWeather.day.condition.icon}" alt="weather-image" />
                <p class="degree">${afterTomWeather.day.maxtemp_c}<sup>o</sup>C</p>
                <p class="sub-degree">${afterTomWeather.day.mintemp_c}<sup>o</sup></p>
                <p class="custom">${afterTomWeather.day.condition.text}</p>
              </div>
            </div>
 `
}


searchInput.addEventListener("input", function () {
  let searchValue = searchInput.value;
  getWeather(searchValue)
})

