import {
  filteredBy,
  setResultsForTest,
  showFemaleOnly,
  showMaleOnly,
  searchByCity,
} from "./directoryLogic";

function person(first, gender, city) {
  return {
    gender,
    name: { first, last: "Test" },
    cell: "555-0100",
    location: { city, state: "NY", postcode: "10001" },
    dob: { age: 30 },
    email: `${first.toLowerCase()}@example.com`,
    picture: { thumbnail: "thumb.png" },
  };
}

function mount(contentIds) {
  document.body.innerHTML = contentIds
    .map((id) => `<div id="${id}"></div>`)
    .join("");
  const input = document.createElement("input");
  input.id = "input-bar";
  input.value = "Boston";
  document.body.appendChild(input);
}

it("filteredBy renders one card per person", () => {
  mount(["content"]);
  filteredBy([person("Amy", "female", "Boston")]);
  expect(document.querySelectorAll("#content .card")).toHaveLength(1);
  expect(document.getElementById("content").textContent).toContain("Amy");
});

it("showFemaleOnly / showMaleOnly filter by gender", () => {
  mount(["content", "switch-gender-text"]);
  setResultsForTest([
    person("Amy", "female", "Boston"),
    person("Bob", "male", "Boston"),
  ]);
  showFemaleOnly();
  expect(document.querySelectorAll("#content .card")).toHaveLength(1);
  expect(document.getElementById("content").textContent).toContain("Amy");
  showMaleOnly();
  expect(document.querySelectorAll("#content .card")).toHaveLength(1);
  expect(document.getElementById("content").textContent).toContain("Bob");
});

it("searchByCity matches the input value exactly", () => {
  mount(["content"]);
  setResultsForTest([
    person("Amy", "female", "Boston"),
    person("Bob", "male", "Austin"),
  ]);
  searchByCity();
  expect(document.querySelectorAll("#content .card")).toHaveLength(1);
  expect(document.getElementById("content").textContent).toContain("Amy");
});
