import axios from "axios";

// Directory data and the sort/filter/search helpers used by Navbar and Search.
// This module is kept separate from the app entry point (index.js) so that
// components can import these helpers without pulling in the ReactDOM render
// side-effect (and without a circular self-import through index.js).

let results;
let byGender = [];
let byCity = [];
let byState = [];
let byPostcode = [];
let isNameSorted = false;
let isAgeSorted = false;

let dataLoaded = false;

export function start() {
  if (dataLoaded) return;
  dataLoaded = true;
  const queryURL = "https://randomuser.me/api/?results=50&nat=us";
  return axios.get(queryURL).then((response) => {
    results = response.data.results;
    filteredBy(results);
  });
}

// Test helper: inject fake results without a network call. Also marks the
// data as loaded so start() does not overwrite the injected fixture.
export function setResultsForTest(nextResults) {
  results = nextResults;
  dataLoaded = true;
}

export function filteredBy(a) {
  const content = document.getElementById("content");
  if (!content) return;
  content.textContent = "";
  for (const [i, person] of a.entries()) {
    const div = document.createElement("div");
    div.setAttribute("class", "card");
    div.innerHTML =
      `
            <img id="image-` +
      i +
      `" src="` +
      person.picture.thumbnail +
      `">
            <div id="name-` +
      i +
      `">Name: ` +
      person.name.first +
      " " +
      person.name.last +
      `</div>
            <div id="cell-` +
      i +
      `">Cell: ` +
      person.cell +
      `</div>
            <div id="city-` +
      i +
      `">City: ` +
      person.location.city +
      `</div>
            <div id="state-` +
      i +
      `">State: ` +
      person.location.state +
      `</div>
            <div id="age-` +
      i +
      `">Age: ` +
      person.dob.age +
      `</div>
            <div id="email-` +
      i +
      `">Email: ` +
      person.email +
      `</div>
        `;
    content.appendChild(div);
  }
}

export function showMaleOnly() {
  byGender = [];
  for (const person of results) {
    if (person.gender === "male") {
      byGender.push(person);
    }
  }
  filteredBy(byGender);
  document.getElementById("switch-gender-text").innerText =
    "Filter by Gender ⚩";
}

export function showFemaleOnly() {
  byGender = [];
  for (const person of results) {
    if (person.gender === "female") {
      byGender.push(person);
    }
  }
  filteredBy(byGender);
  document.getElementById("switch-gender-text").innerText =
    "Filter by Gender ⚨";
}

export function showByLocation() {
  const cityRadio = document.getElementById("radio-city").checked;
  const stateRadio = document.getElementById("radio-state").checked;
  const postcodeRadio = document.getElementById("radio-postcode").checked;
  if (cityRadio) {
    searchByCity();
  } else if (stateRadio) {
    searchByState();
  } else if (postcodeRadio) {
    searchByPostcode();
  } else {
    document.getElementById("radio-city").checked = true;
    searchByCity();
  }
}

export function searchByCity() {
  byCity = [];
  const input = document.getElementById("input-bar").value;
  for (const person of results) {
    if (person.location.city === input) {
      byCity.push(person);
    }
  }
  filteredBy(byCity);
}

export function searchByState() {
  byState = [];
  const input = document.getElementById("input-bar").value;
  for (const person of results) {
    if (person.location.state === input) {
      byState.push(person);
    }
  }
  filteredBy(byState);
}

export function searchByPostcode() {
  byPostcode = [];
  const input = document.getElementById("input-bar").value;
  for (const person of results) {
    if (person.location.postcode === input) {
      byPostcode.push(person);
    }
  }
  filteredBy(byPostcode);
}

export function ageAscending() {
  isAgeSorted = true;
  results.sort(function (a, b) {
    return parseFloat(a.dob.age) - parseFloat(b.dob.age);
  });
  filteredBy(results);
  document.getElementById("switch-age-text").innerText = "Sort by Age ▼";
}

export function ageDescending() {
  isAgeSorted = true;
  results.sort(function (a, b) {
    return parseFloat(b.dob.age) - parseFloat(a.dob.age);
  });
  filteredBy(results);
  document.getElementById("switch-age-text").innerText = "Sort by Age ▲";
}

function compareText(textA, textB) {
  if (textA < textB) return -1;
  if (textA > textB) return 1;
  return 0;
}

export function nameAscending() {
  isNameSorted = true;
  results.sort(function (a, b) {
    return compareText(a.name.first, b.name.first);
  });
  filteredBy(results);
  document.getElementById("switch-name-text").innerText = "Sort by Name ▼";
}

export function nameDescending() {
  isNameSorted = true;
  results.sort(function (a, b) {
    return compareText(b.name.first, a.name.first);
  });
  filteredBy(results);
  document.getElementById("switch-name-text").innerText = "Sort by Name ▲";
}

export function switchGender() {
  if (byGender.length === 0) {
    showMaleOnly();
  } else if (byGender[0].gender === "male") {
    showFemaleOnly();
  } else if (byGender[0].gender === "female") {
    showMaleOnly();
  }
}

export function switchAge() {
  if (isAgeSorted === false) {
    ageDescending();
  } else if (isAgeSorted === true && results[0].dob.age < 30) {
    ageDescending();
  } else if (isAgeSorted === true && results[0].dob.age > 30) {
    ageAscending();
  }
}

export function switchName() {
  const currentFirst = results[0].name.first;
  if (isNameSorted === false) {
    nameAscending();
  } else if (isNameSorted === true && currentFirst.charAt(0) === "A") {
    nameDescending();
  } else if (isNameSorted === true && currentFirst.charAt(0) !== "A") {
    nameAscending();
  }
}
