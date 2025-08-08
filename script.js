const apiKey = "9dba4eeb866ff3ff1bd28b19d33714f2";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&q=";

const searchInput = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
let cityName = document.querySelector(".city");
let temprature = document.querySelector(".temprature");
let humidity = document.querySelector(".humidty");
let windspeed = document.querySelector(".wind");
let maxTemprature = document.querySelector(".max-temp");
let minTemprature = document.querySelector(".min-temp");
let feelsLike = document.querySelector(".feel-like");

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if(response.status == 404){
    document.querySelector('.error').style.display = "block"
    document.querySelector('.weather').style.display = "none"
  }else {
  var data = await response.json();

  cityName.innerHTML = data.name;
  let tempvalue = parseInt(data.main.temp - 273.15);
  temprature.innerHTML = tempvalue + "°c"
  let humidityvalue = data.main.humidity;
  humidity.innerHTML = humidityvalue + "%"
  let windSpeedValue =  parseFloat(data.wind.speed * 18/5);
  windSpeedValue = windSpeedValue.toFixed(2)
  windspeed.innerHTML = windSpeedValue + " km/h";
  let maxTempValue = parseInt(data.main.temp_max - 273.15);
  maxTemprature.innerHTML = maxTempValue + "°c";
  let minTempValue = parseInt(data.main.temp_min - 273.15);
  minTemprature.innerHTML = minTempValue + "°c";
  let feelLike = parseInt(data.main.feels_like - 273.15);
  feelsLike.innerHTML = feelLike + "°c";


if (tempvalue <= 15) {
  temprature.style.color = "blue";
} else if (tempvalue >= 35) {
  temprature.style.color = "red";
} else if (tempvalue >= 16) {
  temprature.style.color = "orange";
} else {
  temprature.style.color = "white";
}

if (humidityvalue <= 25) {
  humidity.style.color = "white";
} else if (humidityvalue >= 75){
  humidity.style.color = "red";
} else if (humidityvalue >= 50) {
  humidity.style.color = "orange";
} else if (humidityvalue >= 26) {
  humidity.style.color = "yellow";
}

if (windSpeedValue <= 15) {
  windspeed.style.color = "white";
} else if (windSpeedValue >= 70) {
  windspeed.style.color = "red";
} else if (windSpeedValue >= 35) {
  windspeed.style.color = "orange";
} else if (windSpeedValue >= 16) {
  windspeed.style.color = "yellow";
} 
if (maxTempValue <= 15) {
  maxTemprature.style.color = "blue";
} else if (maxTempValue >= 35) {
  maxTemprature.style.color = "red";
} else if (maxTempValue >= 16) {
  maxTemprature.style.color = "orange";
} else {
  maxTemprature.style.color = "white";
}
if (minTempValue <= 15) {
  minTemprature.style.color = "blue";
} else if (minTempValue >= 35) {
  minTemprature.style.color = "red";
} else if (minTempValue >= 16) {
  minTemprature.style.color = "orange";
} else {
  minTemprature.style.color = "white";
}
if (feelLike <= 15) {
  feelsLike.style.color = "blue";
} else if (feelLike >= 40) {
  feelsLike.style.color = "red";
} else if (feelLike >= 30 ) {
  feelsLike.style.color = "orange"; 
} else if (feelLike >= 16) {
  feelsLike.style.color = "yellow";
} else {
  feelsLike.style.color = "white";
}


  if (data.weather[0].main === "Clouds") {
    weatherIcon.src = "images/clouds.png";
  } else if (data.weather[0].main === "Clear") {
    weatherIcon.src = "images/clear.png";
  } else if (data.weather[0].main === "Rain") {
    weatherIcon.src = "images/rain.png";
  } else if (data.weather[0].main === "Drizzle") {
    weatherIcon.src = "images/drizzle.png";
  } else if (data.weather[0].main === "Mist") {
    weatherIcon.src = "images/mist.png";
  } else if (data.weather[0].main === "Snow") {
    weatherIcon.src = "images/snow.png";
  }
  document.querySelector(".error").style.display = "none";
  document.querySelector(".weather").style.display = "block";

  }



}

searchButton.addEventListener("click", () => {
  checkWeather(searchInput.value);
});
