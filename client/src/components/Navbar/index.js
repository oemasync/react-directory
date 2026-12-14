import React from "react";
import { switchAge, switchGender, switchName } from "../../directoryLogic";
import "./style.css";

function Navbar() {
  return (
    <div className="Navbar">
      <a href="/">React Directory</a>
      <ul>
        <li>
          <button
            id="switch-name-text"
            onClick={switchName}
            type="button"
          >
            Sort by Name ▲
          </button>
        </li>
        <li>
          <button id="switch-age-text" onClick={switchAge} type="button">
            Sort by Age ▼
          </button>
        </li>
      </ul>
      <ul className="nav-links">
        <li>
          <button
            id="switch-gender-text"
            onClick={switchGender}
            type="button"
          >
            Filter by Gender ⚨
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;
