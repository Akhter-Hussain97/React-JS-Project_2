import React from 'react';
import { Link } from 'react-router-dom';
export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
    <div className="container-fluid">
      <Link className="navbar-brand" to="#m">
         {props.Text}
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon" />
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className='nav-item'>
          <Link className="nav-link " aria-current="page" to="/">
            Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link " to="/About">
            About Us
            </Link>
          </li>
            <ul className="dropdown-menu">
              <li>
                <Link className="dropdown-item" to="/#m">
                  Action
                </Link>
              </li>
              <li>
                <a className="dropdown-item" href="#l">
                  Another action
                </a>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <a className="dropdown-item" href="#k">
                  Something else here
                </a>
              </li>
            </ul>
          <li className="nav-item">
          </li>
        </ul>
        <form className="d-flex" role="search">
        <div className="form-check form-switch">
  <input
    className="form-check-input"
    type="checkbox"
    role="switch"
    id="flexSwitchCheckDefault" onClick={props.ToggleMode}
  />
  <label className="form-check-label" htmlFor="flexSwitchCheckDefault">
    Mode Enable
  </label>
</div>
        </form>
      </div>
    </div>
  </nav>
  )
}
