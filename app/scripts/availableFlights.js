const LATITUDE_KEY = "latitude";
const LONGITUDE_KEY = "longitude";
const ORIGIN_COUNTRY_KEY = "origin-country";
const OIGIN_CITY_KEY = "origin-city";
const CHOSEN_PLANE_ID_KEY = "chosen-plane";
const PLANE_DATA_KEY = "planes-data";
const SELECTED_AIRPORT_KEY =  "selected-airport";
const SELECTED_FLIGHTS_RANGE = "selected-range";
const NEXT_AIRPORT = "next-airport";
const ORIGIN_COORDINATES_LAT = "origin-lat";
const ORIGIN_COORDINATES_LNG = "origin-lng";

const SELECTED_PLANE_REGISTRATION = "selected-registration";
const SELECTED_PLANE_TYPE= "selected-type";
const SELECTED_PLANE_STATUS = "selected-status";
const SELECTED_PLANE_AIRLINE = "selected-airline";
const SELECTED_PLANE_SPEED = "selected-speed";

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

class Plane
{
  constructor(id,registration,location,range,avgSpeed,type,status,airline)
  {
    this._id = id;
    this._registration = registration;
    this._location = location;
    this._range = range;
    this._avgSpeed = avgSpeed;
    this._type = type;
    this._status = status;
    this._airline = airline;
  }
  get location()
  {
    return this._location;
  }
  get status()
  {
    return this._status;
  }
  toString()
  {
    let output ="";
    output += `<tr><th class="mdl-data-table mdl-js-data-table mdl-data-table">`
    output += `<input type="radio"  class="mdl-radio__button" name="options" value="${this._id}"></th>`
    output += `<th class="mdl-data-table mdl-js-data-table mdl-data-table">${this._id}</th>`;
    output += `<th class="mdl-data-table mdl-js-data-table mdl-data-table ">${this._registration}</th>`;
    output += `<th class="mdl-data-table mdl-js-data-table mdl-data-table ">${this._location}</th>`;
    output += `<th class="mdl-data-table mdl-js-data-table mdl-data-table ">${this._range}</th>`;
    output += `<th class="mdl-data-table mdl-js-data-table mdl-data-table ">${this._avgSpeed}</th>`;
    output += `<th class="mdl-data-table mdl-js-data-table mdl-data-table ">${this._type}</th>`;
    output += `<th class="mdl-data-table mdl-js-data-table mdl-data-table mdl-shadow--0dp" style = "color:green;">${this._status}</th>`;
    output += `<th class="mdl-data-table mdl-js-data-table mdl-data-table mdl-shadow--0dp">${this._airline}</th></tr>`;
    return output;
  }
}

class PlaneDetails
{
  constructor()
  {
    this._planeDetails = [];
  }
  get planeData()
  {
    return this._planeDetails;
  }
  get totalDetailCount()
  {
    return this._planeDetails.length;
  }
  addPlaneDetail(id, registration, location, range, avgSpeed, type, status, airline)
  {
		let planeInstance = new Plane(id, registration, location, range, avgSpeed, type, status, airline);
    this._planeDetails.push(planeInstance);
  }
}

let planeDetails = new PlaneDetails(); // new global instance for the plane data

//check if plane data exists in local storage on load
let planesData = localStorage.getItem(PLANE_DATA_KEY);
let planesDataString = JSON.parse(planesData);

if (planesDataString !== "" && planesDataString !== 0 && planesDataString !== "undefined" && planesDataString !== null)
{
  processPlaneData(planesDataString);
}
else
{
  planeApi();
}

function planeApi()
{
  let url = `https://eng1003.monash/api/v1/planes/`;
  let data = {
      callback: "processPlaneData"
            }
  webServiceRequest(url,data);
}

function processPlaneData(details)
{
  details.airplanes.sort(function (lowerValue, higherValue)
  {
    return lowerValue.range - higherValue.range;
  });

  if (typeof(Storage) !== "undefined")
	{
    let planeDataString = JSON.stringify(details);
    localStorage.setItem(PLANE_DATA_KEY, planeDataString);

    for (let i=0; i<details.airplanes.length; i++)
    {
      planeDetails.addPlaneDetail(details.airplanes[i].id,details.airplanes[i].registration,details.airplanes[i].location,details.airplanes[i].range,details.airplanes[i].avgSpeed, details.airplanes[i].type, details.airplanes[i].status, details.airplanes[i].airline);
    }
	}
	else
	{
		console.log("Browser does ot support local storage");
	}
}

function countryAndCity()
{
  let country = localStorage.getItem(ORIGIN_COUNTRY_KEY);
  let city = localStorage.getItem(OIGIN_CITY_KEY);

  let url = `https://eng1003.monash/api/v1/airports/`;
  let data = {
    country: country,
    city: city,
    callback: "airportCallBack"
  };
  webServiceRequest(url,data);
}

function airportCallBack(details)
{
  let output = "";//initialisation
  let lat = 0;
  let lng = 0;
  for (let i in planeDetails.planeData)
  {
    for(let j =0; j<details.length; j++)
    {
      if(planeDetails.planeData[i].location === details[j].airportCode && planeDetails.planeData[i].status == "available")
      {
        output += planeDetails.planeData[i];
        lat = details[j].latitude;
        lng = details[j].longitude;
      }
    }
  }
  if (output !== "")
  {
    localStorage.setItem(ORIGIN_COORDINATES_LAT, lat);
    localStorage.setItem(ORIGIN_COORDINATES_LNG, lng);
    map.panTo([lng,lat]);
  }
  displayTable(output);
}

function displayTable(output)
{
  if (output == "")
  {
    alert("There are no planes available in this location.");

    //load a function and that gets a different set of planes and displays it on the planeTableRef

  }
  else
  {
    let planeTableRef = document.getElementById("flight-table");
    planeTableRef.innerHTML = output;
  }
}

function planeChosen()
{
  for (let i = 0; i<markersStorage.length; i++)
  {
    markersStorage[i].remove();
  }
  let selectedPlaneRef = document.getElementsByName("options");
  let selectedPlane = "";
  for (let i=0; i<selectedPlaneRef.length; i++) {
      if (selectedPlaneRef[i].checked) {
          selectedPlane = selectedPlaneRef[i].value;
          localStorage.setItem(CHOSEN_PLANE_ID_KEY,selectedPlane);
          break;
      }
  }
  originLocation();
}
document.getElementById("select-plane").addEventListener("click", planeChosen);

// Figuring out what city the selected plane is coming from
function originLocation()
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

function flightDetails(details)
{
  const GET_CORRECT_ID = 1; // no magic number
  // Airport
  let planeChosen = localStorage.getItem(CHOSEN_PLANE_ID_KEY) - GET_CORRECT_ID;
  let selectedAirport = details.airplanes[planeChosen].location;
  localStorage.setItem(SELECTED_AIRPORT_KEY, selectedAirport);
  // Range
  localStorage.removeItem(SELECTED_FLIGHTS_RANGE); // remove existing data
  let selectedRange = details.airplanes[planeChosen].range;
  localStorage.setItem(SELECTED_FLIGHTS_RANGE,selectedRange);
  // Registration
  let selectedRegistration = details.airplanes[planeChosen].registration;
  localStorage.setItem(SELECTED_PLANE_REGISTRATION,selectedRegistration);
  // Type
  let selectedType = details.airplanes[planeChosen].type;
  localStorage.setItem(SELECTED_PLANE_TYPE,selectedType);
  // Status
  let selectedStatus = details.airplanes[planeChosen].status;
  localStorage.setItem(SELECTED_PLANE_STATUS,selectedStatus);
  // Airline
  let selectedAirline = details.airplanes[planeChosen].airline;
  localStorage.setItem(SELECTED_PLANE_AIRLINE,selectedAirline);
  // Speed
  let selectedSpeed = details.airplanes[planeChosen].avgSpeed;
  localStorage.setItem(SELECTED_PLANE_SPEED,selectedSpeed);

  showMap();
}

//run when page loads
countryAndCity();
