const PLANE_DATA_KEY = "planes-data";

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

function planeApi()
{
  let url = `https://eng1003.monash/api/v1/planes/`;
  let data = {
      callback: "processPlaneData"
            }
  webServiceRequest(url,data)
}

function processPlaneData(details)
{
  let planeData = JSON.stringify(details);
  localStorage.setItem(PLANE_DATA_KEY, planeData);
  sortPlanesData(details);
}

//run when the code loads
let planesData = localStorage.getItem(PLANE_DATA_KEY);

if (planesData !== "" && planesData !== 0 && planesData !== "undefined" && planesData !== null)
{
  let planeDataString = JSON.parse(planesData);
  sortPlanesData(planeDataString);
}
else
{
  planeApi();
}

function sortPlanesData(details)
{
  let output = ""
  output += `<tr><th><center>ID</center></th><th onclick= "sortTable(1)"><center>Registration</center></th><th onclick= "sortTable(2)"><center>Location</center></th>`;
  output += `<th><center>Range (km)</center></th><th><center>Average Speed (knots)</center></th><th onclick= "sortTable(5)"><center>Type</center></th>`;
  output += `<th onclick= "sortTable(6)"><center>Status</center></th><th onclick= "sortTable(7)"><center>Airline</center></th></tr></thead></tr>`;
  details.airplanes.sort(function (lowerValue, higherValue)
  {
    return lowerValue.id - higherValue.id;
  });
      for (let i=0; i<details.airplanes.length; i++)
      {
        output += `<tr>`
        output += `<td class="mdl-data-table__cell--non-numeric"><center>${details.airplanes[i].id}</center></td>`;
        output += `<td class="mdl-data-table__cell--non-numeric"><center>${details.airplanes[i].registration}</center></td>`;
        output += `<td class="mdl-data-table__cell--non-numeric"><center>${details.airplanes[i].location}</center></td>`;
        output += `<td class="mdl-data-table__cell--non-numeric"><center>${details.airplanes[i].range}</center></td>`;
        output += `<td class="mdl-data-table__cell--non-numeric"><center>${details.airplanes[i].avgSpeed}</center></td>`;
        output += `<td class="mdl-data-tablye__cell--non-numeric"><center>${details.airplanes[i].type}</center></td>`;
        if(details.airplanes[i].status === "available")
        {
          output += `<td class="mdl-data-table__cell--non-numeric" style = "color:green;"><center>${details.airplanes[i].status}</center></td>`;
        }
        else
        {
          output += `<td class="mdl-data-table__cell--non-numeric" style = "color:red;"><center>${details.airplanes[i].status}</center></td>`;
        }
        output += `<td class="mdl-data-table__cell--non-numeric"><center>${details.airplanes[i].airline}</center></td></tr>`;
      }
      let display = document.getElementById("flight-table");
      display.innerHTML = output;
}

//An algorithm to sort the table when pressed on the header Registration, location, planetype and Airline
//available at https://www.w3schools.com/howto/howto_js_sort_table.asp
function sortTable(n) {
  var table, rows, switching, i, x, y, shouldSwitch, dir, switchcount = 0;
  table = document.getElementById("flight-table");
  switching = true;
  //Set the sorting direction to ascending:
  dir = "asc";
  /*Make a loop that will continue until no switching has been done:*/
  while (switching) {
    //start by saying: no switching is done:
    switching = false;
    rows = table.rows;
    /*Loop through all table rows (except the first, which contains table headers):*/
    for (i = 1; i < (rows.length - 1); i++) {
      //start by saying there should be no switching:
      shouldSwitch = false;
      /*Get the two elements you want to compare, one from current row and one from the next:*/
      x = rows[i].getElementsByTagName("TD")[n];
      y = rows[i + 1].getElementsByTagName("TD")[n];
      /*check if the two rows should switch place, based on the direction, asc or desc:*/
      if (dir == "asc") {
        if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
          //if so, mark as a switch and break the loop:
          shouldSwitch= true;
          break;
        }
      } else if (dir == "desc") {
        if (x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()) {
          //if so, mark as a switch and break the loop:
          shouldSwitch = true;
          break;
        }
      }
    }
    if (shouldSwitch) {
      /*If a switch has been marked, make the switch and mark that a switch has been done:*/
      rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
      switching = true;
      //Each time a switch is done, increase this count by 1:
      switchcount ++;
    } else {
      /*If no switching has been done AND the direction is "asc",
      set the direction to "desc" and run the while loop again.*/
      if (switchcount == 0 && dir == "asc") {
        dir = "desc";
        switching = true;
      }
    }
  }
}
