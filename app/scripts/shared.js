const LATITUDE_KEY = "latitude";
const LONGITUDE_KEY = "longitude";

function calculateDistance (lonLatArray)
{
//longtitude= North, Latitude = West
//Distance calculator:
const R = 6371e3; // metres
//const φ1 = lat1 * Math.PI/180; // φ, λ in radians
//const φ2 = lat2 * Math.PI/180;
//Since lat and long is already in radians
//const Δφ = (lat2-lat1) * Math.PI/180;
//const Δλ = (lon2-lon1) * Math.PI/180;
// lat2 and lat1 is already in radians
//long2 and long1 already in radians
for (let i = 0; i < lonLatArray.coordiantes.length; i++) {
  let lon2 = lonLatArray[2].coordiantes[1];
  let lon1 = lonLatArray[1].coordiantes[1];
  let lat2 = lonLatArray[2].coordiantes[2];
  let lat1 = lonLatArray[1].coordiantes[2];
}
let λ2 = lon2;
let λ1 = lon1;
let φ2 = lat2;//end of journey
let φ1 = lat1;//begining of journey
const Δφ = (lat2-lat1);
const Δλ = (lon2-lon1);
const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
        Math.cos(φ1) * Math.cos(φ2) *
        Math.sin(Δλ/2) * Math.sin(Δλ/2);
//c is the angular distance in radians, and a is the square of half the chord length between the points.
const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
const distance = R * c; // in metres
cosole.log(distance + "m");
return distance;
}

/* Nicks code

distance between 1 latitude = 111.19
distance between 1 longitude = 91.09
*/

/*
Currently not as important

if ('geolocation' in navigator)
{
  // is available
  navigator.geolocation.getCurrentPosition(positionCallback);
}
else
{
  alert("Geolocation not available at this time");
}
function positionCallback(position)
{
  lat = position.coords.latitude;
  localStorage.setItem(LATITUDE_KEY,lat);
  lng = position.coords.longitude;
  localStorage.setItem(LONGITUDE_KEY,lng);

  map.panTo([lng,lat]);
}
*/
