function refreshWeather(response){
  let temperatureElement= document.querySelector("#temperature");
  let temperature = response.data.temperature.current;
  let cityElement= document.querySelector("#city");
  let descriptionElement= document.querySelector ("#description");
  let windSpeedElement= document.querySelector ("#wind-speed");
  

  cityElement.innerHTML = response.data.city;
  descriptionElement.innerHTML= response.data.condition.description;
  humidityElement.innerHTML= `${response.data.temperature.humidity}%`;
  windSpeedElement.innerHTML= `${response.data.temperature.humidity}%`;
  temperatureElement.innerHTML= Math.round (temperature);

  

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