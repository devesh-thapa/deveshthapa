const PLANE_DATA_KEY = "planes-data";
const ROUTE_LAYER_CODE_FOR_DELETION = "delete-route";
const STORE_NUM_MARKER_FOR_DELETION = "delete-marker";

function confirmationForDeletion()
{
  if (confirm("Are you sure?"))
  {
    let removalChosenPlane= localStorage.removeItem("chosen-plane");
    let removalSelectedRegistration= localStorage.removeItem("selected-registration");
    let removalOriginLat= localStorage.removeItem("origin-lat");
    let removalSelectedAirline= localStorage.removeItem("selected-airline");
    let removalFlightTime= localStorage.removeItem("flight-time");
    let removalSelectedType= localStorage.removeItem("selected-type");
    let removalDestinationTime= localStorage.removeItem("destination-time");
    let removalOriginCountry= localStorage.removeItem("origin-country");
    let removalFlightDate= localStorage.removeItem("flight-date");
    let removalOriginLng= localStorage.removeItem("origin-lng");
    let removalSelectedStatus= localStorage.removeItem("selected-status");
    let removalSelectedRange= localStorage.removeItem("selected-range");
    let removalOriginCity= localStorage.removeItem("origin-city");
    let removalSelectedDistance= localStorage.removeItem("selected-distance");
    let removalSelectedSpeed= localStorage.removeItem("selected-speed");
    let removalSelectedAirport= localStorage.removeItem("selected-airport");
    let removalIntervalAirports = localStorage.removeItem("interval-airports");
    window.location.href = 'homePage.html';
  }
}

function returnHomePage()
{
  //abort route deletion
  localStorage.removeItem(ROUTE_LAYER_CODE_FOR_DELETION);
  localStorage.removeItem(STORE_NUM_MARKER_FOR_DELETION);
  window.location.href = 'homePage.html';
}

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
  // Range
  let rangeRef = document.getElementById("range");
  let range = localStorage.getItem("selected-range");
  rangeRef.innerHTML = range + " km";
  // Speed
  let speedRef = document.getElementById("speed");
  let speed = localStorage.getItem("selected-speed");
  speedRef.innerHTML = speed + " knots";
  // Type
  let typeRef = document.getElementById("type");
  let type = localStorage.getItem("selected-type");
  typeRef.innerHTML = type;
  // Status
  //let statusRef = document.getElementById("status");
  //let status = localStorage.getItem("selected-status");
  //statusRef.innerHTML = status;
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

  // change availability of the plane
  let planeDataString = localStorage.getItem(PLANE_DATA_KEY);
  let planeData = JSON.parse(planeDataString);
  for(let i = 0; i<planeData.airplanes.length; i++)
  {
    for (let prop in planeData.airplanes[i]) {
     if (planeData.airplanes[i].id == id) {
        planeData.airplanes[i].status = "unavailable";
     }
    }
  }
  let storePlaneData = JSON.stringify(planeData);
  localStorage.setItem(PLANE_DATA_KEY, storePlaneData);
}
flightDetails();


/*
class Flight
{
  constructor(airport, destinationAirport, availableFlights, chosenFlights, currentFlights, previousFlights)
  {
    this._airport = airport;
    this._destinationAirport = destinationAirport;
    this._availableFlights = availableFlights;
    this._chosenFlights = chosenFlights;
    this._currentFlights = currentFlights;
    this._previousFlights = previousFlights;
  }

  get airport()
  {
    return this._airport;
  }

  get destinationAirport()
  {
    return this._destinationAirport;
  }

  get availableFlights()
  {
    return this._availableFlights;
  }

  get chosenFlights()
  {
    return this._chosenFlights;
  }

  get currentFlights()
  {
    return this._currentFlights;
  }

  get previousFlights()
  {
    return this._previousFlights;
  }

  get recordCurrentFlights()
  {
    return this._previousFlights.length
  } // need previous flights to be an array of objects.

  set airport(newAirport)
  {
    this._airport = newAirport;
  }

  set destinationAirport(newDestinationAirport)
  {
    this._destinationAirport = newDestinationAirport;
  }

  set availableFlights(newAvailableFlights)
  {
    this._availableFlights = newAvailableFlights;
  }

  set chosenFlights(newChosenFlights)
  {
    this._chosenFlights = newChosenFlights;
  }

  set currentFlights(newCurrentFlights)
  {
    this._currentFlights = newCurrentFlights;
  }

  set previousFlights(newPreviousFlights)
  {
    this._previousFlights = newPreviousFlights;
  }

  toString()
  {
    let output = "";
    let savedPlaneInfo = "";
    for (let i = 0; i < details.length; i++)
    {
    savedPlaneInfo += `<tbody>`;
    savedPlaneInfo += `<th class="mdl-data-table mdl-js-data-table mdl-data-table mdl-shadow--0dp">${this._airport}</th>`;
    savedPlaneInfo += `<th class="mdl-data-table mdl-js-data-table mdl-data-table mdl-shadow--0dp">${this._destinationAirport}</th>`;
    savedPlaneInfo += `<th class="mdl-data-table mdl-js-data-table mdl-data-table mdl-shadow--0dp">${this._availableFlights}</th>`;
    savedPlaneInfo += `<th class="mdl-data-table mdl-js-data-table mdl-data-table mdl-shadow--0dp">${this._chosenFlights}</th>`;
    savedPlaneInfo += `<th class="mdl-data-table mdl-js-data-table mdl-data-table mdl-shadow--0dp">${this._currentFlights}</th>`;
    savedPlaneInfo += `<th class="mdl-data-table mdl-js-data-table mdl-data-table mdl-shadow--0dp">${this._previousFlights}</th>`;
    localStorage.setItem("airports",savedPlaneInfo);
    }
    return savedPlaneInfo;
  }
}

class CurrentAndPreviousFlights
{
  constructor()
  {
    this._listCurrentFlights = [];
    this._listPreviousFlights = [];
  }
  get listCurrentFlights()
  {
    return this._listCurrentFlights;
  }

  get listPreviousFlights()
  {
    return this._listPrevious;
  }

  toString()
  {
    return this._listPreviousFlights + this._listCurrentFlights;
  }
}
*/
