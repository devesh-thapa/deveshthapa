
let chosenPlane = (localStorage.getItem("chosen-plane"));
let selectedRegistration = (localStorage.getItem("selected-registration"));
let selectedAirport = (localStorage.getItem("selected-airport"));
let arrivialDate = (localStorage.getItem('timeTaken'));
let distance = (localStorage.getItem('distance-travelled'));
let departureTime = (localStorage.getItem('departure-time'));
let airline = localStorage.getItem("selected-airline");
let intervalAirportsRef = document.getElementById("intervalAirports");
let intervalAirports = JSON.parse(localStorage.getItem("interval-airports"));
let listOfAirports = "";

for (let i = 1; i<intervalAirports.length; i++ )
{
  listOfAirports += `${intervalAirports[i]}` + " ";
}

let display = document.getElementById("pastFlight-table");

class Flight
{
  constructor(chosenPlane, selectedRegistration, selectedAirport, listOfAirports, departureTime, arrivalTime, distance, selectedAirline)
  {
    this._chosenPlane = chosenPlane;
    this._selectedRegistration = selectedRegistration;
    this._selectedAirport = selectedAirport;
    this._listOfAirports = listOfAirports;
    this._departureTime = departureTime;
    this._arrivalTime = arrivalTime;
    this._distance = distance;
    this._selectedAirline = selectedAirline;
  }
  get chosenPlane()
  { return this._chosenPlane; }
  get selectedRegistration()
  { return this._selectedRegistration; }
  get selectedAirport()
  { return this._selectedAirport; }
  get listOfAirports()
  { return this._listOfAirports; }
  get departureTime()
  { return this._departureTime; }
  get arrivalTime()
  { return this._arrivalTime; }
  get distance()
  { return this._distance; }
  get selectedAirline()
  { return this._selectedAirline; }

  set chosenPlane(ref)
  { this._chosenPlane = ref; }
  set selectedRegistration(ref)
  { this._selectedRegistration = ref; }
  set selectedAirport(ref)
  { this._selectedAirport = ref; }
  set listOfAirports(ref)
  { this._listOfAirports = ref; }
  set departureTime(ref)
  { this._departureTime = ref; }
  set arrivalTime(ref)
  { this._arrivalTime = ref; }
  set distance(ref)
  {this._distance = ref; }
  set selectedAirline(ref)
  { this._selectedAirline = ref; }

  fromData(data)
  {
    this._chosenPlane = data._chosenPlane;
    this._selectedRegistration = data._selectedRegistration;
    this._selectedAirport = data._selectedAirport;
    this._listOfAirports = data._listOfAirports;
    this._departureTime = data._departureTime;
    this._arrivalTime = data._arrivalTime;
    this._distance = data._distance;
    this._selectedAirline = data._selectedAirline;
  }
}

class PlaneDisplay
{
  constructor()
  {
    this._flights = [];
  }
get flights()
{ return this._flights; }

get count()
{ return this._flights.length; }

addFlight(newFlight)
{ newFlight = new Flight(chosenPlane, selectedRegistration, selectedAirport, listOfAirports, departureTime, arrivialDate, distance, airline);
  this._flights.push(newFlight)}

fromData(flightData)
  {
  this._flights = [];
  for (let i = 0; i < flightData._flights.length; i++)
    {
        let flight = new Flight();
        flight.fromData(flightData._flights[i]);
        this._flights.push(flight);
    }
  }
}

let fly = new PlaneDisplay(); // make a new instance

function updateLocalStorage(data)
{
	let push = JSON.stringify(data);
	localStorage.setItem('test', push);
}

function getDataLocalStorage(data)
{
	 data = localStorage.getItem('test');

  try {
    data = JSON.parse(data);
  } catch (e) {
    console.log(e);
  } finally {
    return data;
  }
}

function displayPlanes(data)
{
  let output = "";
  let planeArray = data.flights;
  planeDisplayRef = document.getElementById("pastFlight-table");
  output += `<tr><th><center>ID</center></th><th><center>Registration</center></th><th><center>Origin Airport</center></th>`;
  output += `<th><center>Connecting Airports </center></th><th><center>Departure Time</center></th><th><center>Arrival Time</center></th>`;
  output += `<th><center> Distance Travelled</center></th><th><center>Airline</center></th></tr></thead></tr>`;
  output += `<tr>`;
  for (let i = 0; i < planeArray.length; i++)
  {
      output += `<td class="mdl-data-table__cell--non-numeric"><center>${data.flights[i].chosenPlane}</center></td>
                <td class="mdl-data-table__cell--non-numeric"><center>${data.flights[i].selectedRegistration}</center></td>`;
      output += `<td class="mdl-data-table__cell--non-numeric"><center>${planeArray[i].selectedAirport}</center></td>`;
      output += `<td class="mdl-data-table__cell--non-numeric"><center>${planeArray[i].listOfAirports}</center></td>`;
      output += `<td class="mdl-data-table__cell--non-numeric"><center>${planeArray[i].departureTime}</center></td>`;
      output += `<td class="mdl-data-tablye__cell--non-numeric"><center>${planeArray[i].arrivalTime}</center></td>`;
      output += `<td class="mdl-data-table__cell--non-numeric"><center>${planeArray[i].distance} km</center></td>`;
      output += `<td class="mdl-data-table__cell--non-numeric"><center>${planeArray[i].selectedAirline}</center></td></tr>`;
  }
       planeDisplayRef.innerHTML = output;
}

let data = getDataLocalStorage('test');
if (data !== null)
{
  fly.fromData(data);
}
else
{
  fly.addFlight(chosenPlane, selectedRegistration, selectedAirport, listOfAirports, departureTime, arrivialDate, distance, airline);
  updateLocalStorage(fly);
}

function addToArray()
{
  let chosenPlane = (localStorage.getItem("chosen-plane"));
  let selectedRegistration = (localStorage.getItem("selected-registration"));
  let selectedAirport = (localStorage.getItem("selected-airport"));
  let arrivialDate = (localStorage.getItem('timeTaken'));
  let distance = (localStorage.getItem('distance-travelled'));
  let departureTime = (localStorage.getItem('departure-time'));
  let airline = localStorage.getItem("selected-airline");
  let intervalAirportsRef = document.getElementById("intervalAirports");
  let intervalAirports = JSON.parse(localStorage.getItem("interval-airports"));
  let listOfAirports = "";
  for (let i = 1; i<intervalAirports.length; i++ )
  {
    listOfAirports += `${intervalAirports[i]}` + " ";
  }
  let display = document.getElementById("pastFlight-table");
  fly.addFlight(chosenPlane, selectedRegistration, selectedAirport, listOfAirports, departureTime, arrivialDate, distance, airline);
  updateLocalStorage(fly);
  window.location.href = 'pastFlights.html';
}
displayPlanes(fly);
