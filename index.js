function refreshWeather(response){
  let temperatureElement= document.querySelector("#temperature");
  let temperature = response.data.temperature.current;
  let cityElement= document.querySelector("#city");
  let descriptionElement= document.querySelector ("#description");
  let windSpeedElement= document.querySelector ("#wind-speed");
  let timeElement= document.querySelector ("#time");
  let date= new Date (response.date.time * 1000);
  let iconElement= document.querySelector("#icon")

  iconElement.innerHTML=`<img src="${response.data.condition.icon_url>}" class=weather-app-icon/>`;
  

  cityElement.innerHTML = response.data.city;
  timeElement.innerHTML= formatDate(date);
  descriptionElement.innerHTML= response.data.condition.description;
  humidityElement.innerHTML= `${response.data.temperature.humidity}%`;
  windSpeedElement.innerHTML= `${response.data.temperature.humidity}km/h`;
  temperatureElement.innerHTML= Math.round (temperature);

  function formatDate (date);
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let day = days[date.getDay()];

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  return `${day} ${hours}:${minutes}`;
}

    

function searchcity(city)  {
let apiKey= "eb02t3abb9553b34oaef2f3ba7b44563";
let apiUrl= `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}`;
 axios.get(apiUrl).then(refreshWeather);
  }

function handleSearchSubmit(event) {
  event.preventDefault();
  let searchInput = document.querySelector("#search-form-input");
  
  searchcity(searchInput.value);
}

let searchForm = document.querySelector("#search-form");
searchForm.addEventListener("submit", handleSearchSubmit);