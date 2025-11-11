const MAP_TOKEN = "pk.eyJ1IjoiZ3JvdXAtNjAiLCJhIjoiY2thajVkZmhyMDhiczJxbnN3M3YzM3JjMyJ9.gjIvO_0KP9LFkxfrgu4QIg";
const LATITUDE_KEY = "latitude";
const LONGITUDE_KEY = "longitude";
const WEATHER_KEY = "weather";
const ORIGIN_COORDINATES_LAT = "origin-lat";
const ORIGIN_COORDINATES_LNG = "origin-lng";
const FLIGHT_ROUTE = "flight-route";
const SAVED_ROUTES = "saved-routes";
const ROUTE_LAYER_CODE_FOR_DELETION = "delete-route";
const STORE_NUM_MARKER_FOR_DELETION = "delete-marker";

class Route
{
  constructor(route, routeDistance, routeWeather)
  {
    this._route = route;
    this._routeDistance = routeDistance;
    this._routeWeather = routeWeather;
  }
  get route()
  {
    return this._route;
  }
  get routeDistance()
  {
    return this._routeDistance;
  }
  get routeWeather()
  {
    return this._routeWeather;
  }
  set route(newRoute)
  {
    this._route = newRoute;
  }
  set routeDistance(newRouteDistance)
  {
    this._routeDistance = newRouteDistance;
  }
  set routeWeather(newRouteWeather)
  {
    this._routeWeather = newRouteWeather;
  }
  fromData(routeObject)
	{
		this._route = routeObject._route;
		this._routeDistance = routeObject._routeDistance;
		this._routeWeather = routeObject._routeWeather;
	}
}

class ListOfRoute
{
  constructor()
  {
    this._listOfRoute = [];
  }
  get theRoutes()
  {
    return this._listOfRoute;
  }
  get listOfRoute()
  {
    return this._listOfRoute.length;
  } // the amount of routes that there are
  addARoute(newRoute)
  {
    let planeInstance = new Route(newRoute);
    this._listOfRoute.push(planeInstance);
  }
  fromData(data)
  {
    if (data !== "" && data !== 0 && data !== "undefined" && data !== null)
    {
      // idea from monash workbook
      this._listOfRoute = [];
      for(let i = 0 ; i < data._listOfRoute.length; i++)
      {
        let route = new Route();
        route.fromData(data._listOfRoute[i]);
        this._listOfRoute.push(route);
      }
    }
  }
}
//create a new instance of route that is used to save all of the routes
let savedRoutes = new ListOfRoute();

// retrieve into new variable
let routeData = JSON.parse(localStorage.getItem(SAVED_ROUTES));

// reinitialise savedRoutes variable with an empty listOfRoute
savedRoutes = new ListOfRoute();

// restore data using fromData in listOfRoute
savedRoutes.fromData(routeData);

//test to see if it worked
//console.log(savedRoutes);

mapboxgl.accessToken = MAP_TOKEN;
let map = new mapboxgl.Map({
    container: 'map', // container id
    style: 'mapbox://styles/group-60/cka9fdjhw3f5h1irvmmc4zuvv',//mapbox://styles/group-60/cka9fdjhw3f5h1irvmmc4zuvv, // stylesheet location
    center: [localStorage.getItem(ORIGIN_COORDINATES_LNG), localStorage.getItem(ORIGIN_COORDINATES_LAT)], // starting position [lng, lat] monash clayton
    zoom: 4 // starting zoom
});

map.on('load', function(){
  let originLat = localStorage.getItem(ORIGIN_COORDINATES_LAT);
  let originLng = localStorage.getItem(ORIGIN_COORDINATES_LNG);
  if (originLng !== "" && originLng !== 0 && originLng !== "undefined" && originLng !== null)
  {
    let originAirport = [originLng, originLat];
    map.panTo(originAirport);
  }
  else
  {
    let monashClayton = [145.1343136, -37.9110467];
    map.panTo(monashClayton);
  }
  onMapLoad();
});

function onMapLoad()
{
  let routeString = localStorage.getItem(FLIGHT_ROUTE); //to display saved route to the home page
  if (routeString !== null || undefined || "")
  {
    let route = JSON.parse(routeString);
    let data = {
      route: route
    };
    savedRoutes.addARoute(data);

    // store in local storage
    localStorage.setItem(SAVED_ROUTES,JSON.stringify(savedRoutes));
    airportsOnMap();
    //if the page is reloaded more than once, the page will not display the routes
    deleteData();
  }
}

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

function airportsOnMap()
{
  //let arrayOfMarkerColours = ["#CD6155","#AF7AC5","#5499C7","#45B39D","#F5B041","#AAB7B8","#85929E","#FFA500","#20B2AA","#DAA520","#CD853F","#A0522D","#A52A2A","#B0C4DE","#C0C0C0","#6B8E23","#D2B48C"]; //etc..
  //let arrayOfRouteColours = ["#C0392B","#9B59B6","#2980B9","#16A085","#F39C12","#839192","#34495E","#FF8C00","#008B8B","#B8860B","#D2691E","#8B4513","#800000","#778899","#A9A9A9","#556B2F","#DEB887"]; //etc..

  for (let k = 0; k < savedRoutes.listOfRoute; k++)
  {
    //Previously we had arrayOfRouteColours and arrayOfMarkerColours to vary colours
    //the random colour generator below works equally good
    //got idea from a website, available at https://css-tricks.com/snippets/javascript/random-hex-color/
    let x = Math.round(0xffffff * Math.random()).toString(16);
    let y = (6-x.length);
    let z = `000000`;
    let z1 = z.substring(0,y);
    let color = `#` + z1 + x;

    for (let i = 0; i<savedRoutes.theRoutes[k]._route.route.length; i++)
    {
      let location = savedRoutes.theRoutes[k]._route.route[i];
      let marker = new mapboxgl.Marker({"color": `${color}`});
      marker.setLngLat(location.coordinates);
      marker.addTo(map);
    }

    removeLayerWithId(`route${k}`);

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

      for(let i = 0; i < savedRoutes.theRoutes[k]._route.route.length; i++)
      {
        object.data.geometry.coordinates.push(savedRoutes.theRoutes[k]._route.route[i].coordinates);
      }

      map.addLayer({
                    id: `route${k}`,
                    type: "line",
                    source: object,
                    layout: {"line-join": "round", "line-cap": "round" },
                    paint: {"line-color": `${color}`, "line-width": 6 }
            });

      // got the idea from mapbox website guide
      map.on('click', `route${k}`, function(e) {
        storeRemovalOfLayers(`route${k}`, k);
        window.location.href = 'planeDetails.html';
      });
  }
  deleteData();
}

function deleteData()
{
  localStorage.removeItem(WEATHER_KEY);
}

// got the idea from monash mapbox API tutorial
function removeLayerWithId(idToRemove)
{
    let hasPoly = map.getLayer(idToRemove);
    if (hasPoly !== undefined)
    {
        map.removeLayer(idToRemove);
        map.removeSource(idToRemove);
    }
}

//store the layer id, for the layer to be removed
function storeRemovalOfLayers(idToRemove, k)
{
  localStorage.setItem(ROUTE_LAYER_CODE_FOR_DELETION, idToRemove);
  localStorage.setItem(STORE_NUM_MARKER_FOR_DELETION, k);
}
