const DARKSKY_KEY = "5aaa622d2431f108a930a844c95355c4";
const ARRIVAL_LATITUDE_KEY = "arrival-latitude";
const ARRIVAL_LONGITUDE_KEY = "arrival-longitude";
const WEATHER_KEY = "weather";
const ORIGIN_COORDINATES_LAT = "origin-lat";
const ORIGIN_COORDINATES_LNG = "origin-lng";
const FLIGHT_ROUTE = "flight-route";
const WEATHER_TABLE_ORIGIN = "weather-table-origin";
const WEATHER_TABLE_DEPARTURE = "weather-table-departure";

function webServiceRequest(url,data)
{
    // Build URL parameters from data object.
    let params = "";
    // For each key in data object...
    for (let key in data)
    {
        if (data.hasOwnProperty(key))
        {
            if (params.length == 0)
            {
                // First parameter starts with '?'
                params += "?";
            }
            else
            {
                // Subsequent parameter separated by '&'
                params += "&";
            }

            let encodedKey = encodeURIComponent(key);
            let encodedValue = encodeURIComponent(data[key]);

            params += encodedKey + "=" + encodedValue;
         }
    }
    let script = document.createElement('script');
    script.src = url + params;
    document.body.appendChild(script);
}

function originPositionCallback(lat, lng)
{
  let url = "https://eng1003.monash/api/v1/darksky/";
  let data = {
      u: "dtha0018",
      key: DARKSKY_KEY,
      lat: lat,
      lng: lng,
      callback: "originWeatherCallback"
  }
  webServiceRequest(url,data);
}

function originWeatherCallback(weather)
{
  let output = "";
  output += `<tbody><tr><td class="mdl-data-table__cell--non-numeric">Temperature</td><td>${weather.currently.temperature}&#8451;</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Humidity</td><td>${weather.currently.humidity}%</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Speed</td><td>${weather.currently.windSpeed} km/hr</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Gust</td><td>${weather.currently.windGust} knots</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Bearing</td><td>${weather.currently.windBearing}</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">UV Index</td><td>${weather.currently.uvIndex}</td></tr></tbody>`;
  output += `</table>`;
  localStorage.removeItem(WEATHER_TABLE_ORIGIN);
  localStorage.setItem(WEATHER_TABLE_ORIGIN, output);
  let origin = localStorage.getItem(WEATHER_TABLE_ORIGIN);
  let tableRef = document.getElementById("weatherTable-origin");
  tableRef.innerHTML = origin;
}

function destinationPositionCallback(lat, lng)
{
  let url = "https://eng1003.monash/api/v1/darksky/";
  let data = {
      u: "dtha0018",
      key: DARKSKY_KEY,
      lat: lat,
      lng: lng,
      callback: "destinationWeatherCallback"
  }
  webServiceRequest(url,data);
}

function destinationWeatherCallback(destinationWeather)
{
  let output = "";
  output += `<table class="mdl-data-table mdl-js-data-table mdl-shadow--2dp" style="border-collapse: collapse; padding: 15px;">`;
  output += `<tbody><tr><td class="mdl-data-table__cell--non-numeric">Temperature</td><td>${destinationWeather.currently.temperature}&#8451;</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Humidity</td><td>${destinationWeather.currently.humidity}%</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Speed</td><td>${destinationWeather.currently.windSpeed} km/hr</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Gust</td><td>${destinationWeather.currently.windGust} knots</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Bearing</td><td>${destinationWeather.currently.windBearing}</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">UV Index</td><td>${destinationWeather.currently.uvIndex}</td></tr></tbody>`;
  output += `</table>`;
  localStorage.removeItem(WEATHER_TABLE_DEPARTURE);
  localStorage.setItem(WEATHER_TABLE_DEPARTURE, output);
  let departure = localStorage.getItem(WEATHER_TABLE_DEPARTURE);
  let tableRef = document.getElementById("weatherTable-destination");
  tableRef.innerHTML = departure;
}


function getLocation ()
{
  let originLatitude = localStorage.getItem(ORIGIN_COORDINATES_LAT);
  originLatitudee = JSON.parse(originLatitude);
  let originLongitude = localStorage.getItem(ORIGIN_COORDINATES_LNG);
  originLongitude = JSON.parse(originLongitude);
  originPositionCallback(originLatitude,originLongitude);
  //departurePositionCallback(departureLatitude, departureLongitude);
}
//Run when the page loads
getLocation();


//Han's changes and some extra changes above!!

//Flight route for destination weather
function getLocationOfDeparture()
{
  let coordsOnFlightRoutes = localStorage.getItem(FLIGHT_ROUTE);
  let coords = JSON.parse(coordsOnFlightRoutes);
  let coord = coords[coords.length - 1];
  let departureLatitude = coord.coordinates[0];
  let departureLongitude = coord.coordinates[1];
  destinationPositionCallback(departureLongitude,departureLatitude);
  //departurePositionCallback(departureLatitude, departureLongitude);
}
getLocationOfDeparture();
/*
//need past coordinates and past time!!!
function getPastDestinationOfDeparture()
{
  //havent have a localstorage for past flights yet!!!
  let coordsOnFlightRoutes = localStorage.getItem(FLIGHT_ROUTE);
  let coords = JSON.parse(coordsOnFlightRoutes);
  let coord = coords[coords.length - 1];
  let departureLatitude = coord.coordinates[0];
  let departureLongitude = coord.coordinates[1];
  pastDestinationPositionCallback(departureLongitude,departureLatitude);
  //departurePositionCallback(departureLatitude, departureLongitude);
}
getPastDestinationOfDeparture();

function getPastOriginOfDeparture()
{
  //havent have a localstorage for past flights yet!!!
  let coordsOnFlightRoutes = localStorage.getItem(FLIGHT_ROUTE);
  let coords = JSON.parse(coordsOnFlightRoutes);
  let coord = coords[0];
  let departureLatitude = coord.coordinates[0];
  let departureLongitude = coord.coordinates[1];
  pastOriginPositionCallback(departureLongitude,departureLatitude);
  //departurePositionCallback(departureLatitude, departureLongitude);
}
getPastOriginOfDeparture();
*/
function pastOriginPositionCallback(lat, lng, time)
{
  let url = "https://eng1003.monash/api/v1/darksky/";
  let data = {
      u: "dtha0018",
      key: DARKSKY_KEY,
      lat: lat,
      lng: lng,
      time: time,
      callback: "pastOriginWeatherCallback"
  }
  webServiceRequest(url,data);
}

function pastDestinationPositionCallback(lat, lng, time)
{
  let url = "https://eng1003.monash/api/v1/darksky/";
  let data = {
      u: "dtha0018",
      key: DARKSKY_KEY,
      lat: lat,
      lng: lng,
      time: time,
      callback: "pastDestinationWeatherCallback"
  }
  webServiceRequest(url,data);
}

function pastOriginWeatherCallback(weather)
{
  let output = "";
  output += `<tbody><tr><td class="mdl-data-table__cell--non-numeric">Temperature</td><td>${weather.currently.temperature}&#8451;</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Humidity</td><td>${weather.currently.humidity}%</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Speed</td><td>${weather.currently.windSpeed} km/hr</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Gust</td><td>${weather.currently.windGust} knots</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Bearing</td><td>${weather.currently.windBearing}</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">UV Index</td><td>${weather.currently.uvIndex}</td></tr></tbody>`;
  output += `</table>`;
  localStorage.removeItem(WEATHER_TABLE_ORIGIN);
  localStorage.setItem(WEATHER_TABLE_ORIGIN, output);
  let origin = localStorage.getItem(WEATHER_TABLE_ORIGIN);
  let tableRef = document.getElementById("weatherTable-origin");
  tableRef.innerHTML = origin;
}

function pastDestinationWeatherCallback(destinationWeather)
{
  let output = "";
  output += `<table class="mdl-data-table mdl-js-data-table mdl-shadow--2dp" style="border-collapse: collapse; padding: 15px;">`;
  output += `<tbody><tr><td class="mdl-data-table__cell--non-numeric">Temperature</td><td>${destinationWeather.currently.temperature}&#8451;</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Humidity</td><td>${destinationWeather.currently.humidity}%</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Speed</td><td>${destinationWeather.currently.windSpeed} km/hr</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Gust</td><td>${destinationWeather.currently.windGust} knots</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">Wind Bearing</td><td>${destinationWeather.currently.windBearing}</td></tr>`;
  output += `<tr><td class="mdl-data-table__cell--non-numeric">UV Index</td><td>${destinationWeather.currently.uvIndex}</td></tr></tbody>`;
  output += `</table>`;
  localStorage.removeItem(WEATHER_TABLE_DEPARTURE);
  localStorage.setItem(WEATHER_TABLE_DEPARTURE, output);
  let departure = localStorage.getItem(WEATHER_TABLE_DEPARTURE);
  let tableRef = document.getElementById("weatherTable-destination");
  tableRef.innerHTML = departure;
}
setTimeout("checkData", 2500);

function checkData()
{
  if (localStorage.getItem(WEATHER_TABLE_DEPARTURE) === null) {
  alert("Sorry. There is no data present.");
  }
  if (localStorage.getItem(WEATHER_TABLE_ORIGIN) === null) {
  alert("Sorry. There is no data present.");
  }
}
