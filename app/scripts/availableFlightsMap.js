const MAP_TOKEN = "pk.eyJ1IjoiZ3JvdXAtNjAiLCJhIjoiY2thajVkZmhyMDhiczJxbnN3M3YzM3JjMyJ9.gjIvO_0KP9LFkxfrgu4QIg";

mapboxgl.accessToken = MAP_TOKEN;
const LIMIT_AIRPORT_SELECT  = 15;
const AIRPORT_LOCATIONS = "airports";
const TEMPORARY_LAT = "temp-lat";
const TEMPORARY_LNG = "temp-lng";
const FLIGHT_ROUTE = "flight-route";
const ROUTE_INTERVALS = "interval-airports";

let chosenAirports = []; //initialisation
let intervalAirports = [];
let markersStorage = [];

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

function showMap()
{
  let range = localStorage.getItem(SELECTED_FLIGHTS_RANGE);
  let lat =   localStorage.getItem(ORIGIN_COORDINATES_LAT);
  let lng = localStorage.getItem(ORIGIN_COORDINATES_LNG);

  let location = {
    coordinates: [lng, lat]
  };
  chosenAirports.push(location);
  map.panTo([lng,lat]);

  let urlAirport = `https://eng1003.monash/api/v1/airports/`
  let nearestAirport =
  {
    lat: lat,
    lng: lng,
    range: range,
    callback: "airportsOnMap"
  }
  webServiceRequest(urlAirport, nearestAirport);
}

function changingAirport(lat,lng)
{
  for (let i = 0; i<markersStorage.length; i++)
  {
    markersStorage[i].remove();
  }
  let range = localStorage.getItem(SELECTED_FLIGHTS_RANGE);
  //lat = localStorage.getItem(TEMPORARY_LAT);
  //lng =localStorage.getItem(TEMPORARY_LNG);
  let urlAirport = `https://eng1003.monash/api/v1/airports/`
  let nearestAirport =
  {
    lat: lat,
    lng: lng,
    range: range,
    callback: "airportsOnMap"
  }
  webServiceRequest(urlAirport, nearestAirport);
}

function airportsOnMap(results)
{
  for (let i = 0; i <results.length; i++)
  {
    let lat = results[i].latitude;
    let lng = results[i].longitude;
    let name = results[i].name;
    let aCode = results[i].airportCode;
    let locations = [
      {
        coords: [lng, lat],
        display: `${name}<br><label class="mdl-checkbox mdl-js-checkbox mdl-js-ripple-effect" for="checkbox-2"><input type="checkbox" onchange="checkboxLocation(${lat},${lng},'${aCode}');" id="checkbox-2" class="mdl-checkbox__input"><span class="mdl-checkbox__label">Select</span></label>`
      }
    ]

    for (let k = 0; k <locations.length; k++)
    {
      let location = locations[k];
      let marker = new mapboxgl.Marker({"color": "red"});
      marker.setLngLat(location.coords);
      markersStorage.push(marker);

      let popup = new mapboxgl.Popup({ offset: 45});
      popup.setHTML(location.display);
      marker.setPopup(popup);
      marker.addTo(map);
      popup.addTo(map);
    }
  }
  //console.log(markersStorage);
}

let map = new mapboxgl.Map({
    container: 'map', // container id
    style: 'mapbox://styles/group-60/cka9fdjhw3f5h1irvmmc4zuvv', // stylesheet location
    center: [localStorage.getItem(ORIGIN_COORDINATES_LNG),localStorage.getItem(ORIGIN_COORDINATES_LAT)], // starting position [lng, lat]
    zoom: 6 // starting zoom
    });

    // got the idea from mapbox API webpage ~ guide
    map.on('load', function() {
    map.loadImage(
    'https://img.icons8.com/emoji/350/000000/airplane-emoji.png',
    function(error, image)
    {
    if (error) throw error;
    map.addImage('plane', image);
    map.addSource('point',
    {
      'type': 'geojson',
      'data':
            {
              'type': 'FeatureCollection',
              'features': [
                {
                  'type': 'Feature',
                  'geometry':
                  {
                    'type': 'Point',
                    'coordinates': [localStorage.getItem(ORIGIN_COORDINATES_LNG),localStorage.getItem(ORIGIN_COORDINATES_LAT)]
                  }
                }
                  ]
                }
              });
    map.addLayer({
      'id': 'points',
      'type': 'symbol',
      'source': 'point',
      'layout': {
        'icon-image': 'plane',
        'icon-size': 0.25
      }
      });
      }
    );
    });

function checkboxLocation(lat, lng, aCode)
{
  let location = {
    coordinates: [lng, lat]
  };
  intervalAirports.push(aCode);
  chosenAirports.push(location);
  map.panTo([lng,lat]);
  changingAirport(lat,lng);
  //console.log(lat + " " + lng);
}

function intervals(airportCode)
{
  intervalAirports.push(airportCode);
}

function routes()
{
  // got the idea from monash mapbox API tutorial
    let object = {
          type: "geojson",
          data: {
                type: "Feature",
                properties: {},
                geometry: {
                          type: "LineString",
                          coordinates: []
                                    }
                                  }
                                };
      for(let i = 0; i < chosenAirports.length; i++)
      {
        object.data.geometry.coordinates.push(chosenAirports[i].coordinates);
      }
      map.addLayer({
                    id: "routes",
                    type: "line",
                    source: object,
                    layout: { "line-join": "round", "line-cap": "round" },
                    paint: { "line-color": "black", "line-width": 6 }
            });
        }

function deleteData()
{
  localStorage.removeItem(TEMPORARY_LNG); // remove existing data
  localStorage.removeItem(TEMPORARY_LNG);
}
document.getElementById("reset").addEventListener("click", deleteData);

function storeRoute()
{
  let airports = JSON.stringify(chosenAirports);
  localStorage.setItem(FLIGHT_ROUTE, airports);

  let aCode = JSON.stringify(intervalAirports);
  localStorage.setItem(ROUTE_INTERVALS, aCode);
}
document.getElementById("confirm-page").addEventListener("click", storeRoute);
