let test = localStorage.getItem('flight-route');
test = JSON.parse(test);
testRef = test[0].coordinates[1];
//console.log(test.length);
//console.log(testRef);

// Calculate Distance
let d = 0;
for (let i = 1; i < test.length; i++)
{
  let lon1 = test[i-1].coordinates[0]; // longitude coordinate
  let lat1 = test[i-1].coordinates[1]; // latitude coordinates

  let lon2 = test[i].coordinates[0]; // longitude coordinate
  let lat2 = test[i].coordinates[1]; // latitude coordinates

  const R = 6371e3; // metres
  const w = lat1 * Math.PI/180; // φ, λ in radians /φ1
  const x = lat2 * Math.PI/180; // φ2
  const y = (lat2-lat1) * Math.PI/180; // Δφ
  const z = (lon2-lon1) * Math.PI/180; // Δλ

  const a = Math.sin(y/2) * Math.sin(y/2) +
            Math.cos(w) * Math.cos(x) *
            Math.sin(z/2) * Math.sin(z/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  d += R * c; // in metres
}
let e = Math.round(d/1000);
localStorage.setItem('distance-travelled',e);


function calculateTimeTaken(d)
{
  let startTime = localStorage.getItem("flight-time");
  startTime = JSON.parse(startTime);
  startTime = startTime.split(':');
  startTime[0] = Number(startTime[0]);
  startTime[1] = Number(startTime[1]);

  let startDate = localStorage.getItem("flight-date");
  startDate = JSON.parse(startDate);
  startDate = startDate.split('-');
  startDate[0] = Number(startDate[0]);
  startDate[1] = Number(startDate[1]);
  startDate[2] = Number(startDate[2]);

  let speed = localStorage.getItem("selected-speed");

  let departureTime = new Date(startDate[0], startDate[1] - 1, startDate[2] , startTime[0] , startTime[1]).toUTCString();
  departureTime = departureTime.split(' ').slice(0, 5).join(' ');
  localStorage.setItem('departure-time',departureTime)
  dist = d/1000 // MAGIC NUMBER
  hours = Math.floor(dist/speed); // how many hours in flight

	mins =  Number(Math.abs(60*((dist/speed) - Math.floor(dist/speed))).toFixed(0));  // how many minutes


  let travel = new Date(startDate[0], startDate[1] - 1, startDate[2] , startTime[0] + hours, startTime[1] + mins).toUTCString();
  travel = travel.split(' ').slice(0, 5).join(' ');
  localStorage.setItem('timeTaken',travel);
}

let destinationTime = calculateTimeTaken(d);


//  distanceTravelled += distanceInputs(localStorage.getItem('longitude') ,localStorage.getItem('origin-lng'),localStorage.getItem('latitude'), localStorage.getItem('origin-lat'))
// let destinationTime = timeTaken(distanceTravelled);
localStorage.setItem("destination-time",destinationTime);

/*
<main class="mdl-layout__content">
  <button class="mdl-button mdl-js-button mdl-button--raised mdl-js-ripple-effect mdl-button--colored" onclick="window.location.href = 'availableFlightsNextPoint.js';" style="margin-left: 700px">Next</button>
  <button class="mdl-button mdl-js-button mdl-button--raised mdl-js-ripple-effect mdl-button--colored" onclick="window.location.href = 'confirmFlights.html';" style="margin-left: 100px">Finsih</button>
*/
