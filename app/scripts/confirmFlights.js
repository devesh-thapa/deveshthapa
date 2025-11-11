function confirmation()
{
  alert("Flight Confirmed!");
  window.location.href = 'planeDetails.html';
}
/*
function confirmationPage()
{
  let country = localStorage.getItem(ORIGIN_COUNTRY_KEY);
  let city = localStorage.getItem(OIGIN_CITY_KEY);

    let url = `https://eng1003.monash/api/v1/planes/`;
    let data = {
      country: country,
      city: city,
      callback: "flightDetails"
                };
    webServiceRequest(url,data);
}
*/
function flightDetails()
{
  // ID
  let idRef = document.getElementById("id");
  let id = localStorage.getItem("chosen-plane");
  idRef.innerHTML = id;

  // Registration
  let registrationRef = document.getElementById("registration");
  let registration = localStorage.getItem("selected-registration");
  registrationRef.innerHTML = registration;

  // Airport
  let airportRef = document.getElementById("airport");
  let airport = localStorage.getItem("selected-airport");
  airportRef.innerHTML = airport;

  // Date
  let dateRef = document.getElementById("date");
  let date = localStorage.getItem("flight-date");
  date = JSON.parse(date);
  date = date.split("-");
  date = new Date(date[0], Number(date[1]) -1, Number(date[2]) + 1, 0, 0, 0).toUTCString();
  date = date.split(' ').slice(0, 4).join(' ');
  dateRef.innerHTML = date;

  // Time
  let timeRef = document.getElementById("time");
  let time = localStorage.getItem("flight-time");
  time = JSON.parse(time);
  timeRef.innerHTML = time;

  // Type
  let typeRef = document.getElementById("type");
  let type = localStorage.getItem("selected-type");
  typeRef.innerHTML = type;

  // Status
  let statusRef = document.getElementById("status");
  let status = localStorage.getItem("selected-status");
  statusRef.innerHTML = status;

  // Airline
  let airlineRef = document.getElementById("airline");
  let airline = localStorage.getItem("selected-airline");
  airlineRef.innerHTML = airline;

  // Interval Airports
  let intervalAirportsRef = document.getElementById("intervalAirports");
  let intervalAirports = JSON.parse(localStorage.getItem("interval-airports"));
  let listOfAirports = "";
  for (let i = 1; i<intervalAirports.length; i++ )
  {
    listOfAirports += `${intervalAirports[i]} <br>`;
  }
  intervalAirportsRef.innerHTML = listOfAirports;
}
flightDetails();
