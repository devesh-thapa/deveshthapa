const FLIGHT_DATE_KEY = "flight-date";
const FLIGHT_TIME_KEY ="flight-time";
const ORIGIN_COUNTRY_KEY = "origin-country";
const OIGIN_CITY_KEY = "origin-city";
const BOOKING_DATE = "dateInput";
const BOOKING_TIME = "timeInput";
const FLIGHT_ROUTE = "flight-route";

function confirmButton()
{
  let originCountryRef = document.getElementById(ORIGIN_COUNTRY_KEY);
  let originCountry = originCountryRef.value;
  localStorage.setItem(ORIGIN_COUNTRY_KEY,originCountry.toUpperCase());

  let originCityRef = document.getElementById(OIGIN_CITY_KEY);
  let originCity = originCityRef.value;
  localStorage.setItem(OIGIN_CITY_KEY, originCity.toUpperCase());

  let timeRef = document.getElementById(BOOKING_TIME);
  let time = JSON.stringify(timeRef.value);
  localStorage.setItem(FLIGHT_TIME_KEY,time);

  let dateRef = document.getElementById(BOOKING_DATE);
  let date = JSON.stringify(dateRef.value);
  localStorage.setItem(FLIGHT_DATE_KEY,date);

  if (originCountry !== "" && originCity !== "" && time !== null && date !== null)
  {
    window.location.href = "availableFlights.html";
  }
  else
  {
    alert("Enter all required data and/or valid data to confirm!")
  }
}
