import { Link, NavLink } from "react-router-dom";
import logo from "../assets/aldbrew.png";

function AsideMenu({ isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? "sidebar--open" : ""} `}>
      <button className="sidebar__close" onClick={onClose}>
        X
      </button>
      <div className="container">
        <div className="sidebar-top">
          <Link className="sidebar-nav__link" to="/">
            <img className="" src={logo} alt="Logo" />
          </Link>
          <h2 className="sidebar__title">AldBrew</h2>
          <h3 className="sidebar__slogan">From Azeroth to your Glass</h3>
        </div>

        <div className="sidebar-nav">
          <h3 className="sidebar-nav__title">Navigation</h3>
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__list-item">
              <NavLink className="sidebar-nav__link" to="/">
                Home
              </NavLink>
            </li>
            <li className="sidebar-nav__list-item">
              <NavLink className="sidebar-nav__link" to="/catalog">
                Catalog
              </NavLink>
            </li>
          </ul>
          <h3 className="sidebar-nav__title">Categories</h3>
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__list-item">
              <NavLink className="sidebar-nav__link" to="/catalog/whiskey">
                Whiskey
              </NavLink>
            </li>
            <li className="sidebar-nav__list-item">
              <NavLink className="sidebar-nav__link" to="/catalog/gin">
                Gin
              </NavLink>
            </li>
            <li className="sidebar-nav__list-item">
              <NavLink className="sidebar-nav__link" to="/catalog/rum">
                Rum
              </NavLink>
            </li>
            <li className="sidebar-nav__list-item">
              <NavLink className="sidebar-nav__link" to="/catalog/tequila">
                Tequila
              </NavLink>
            </li>
          </ul>
          <h3 className="sidebar-nav__title">Personal</h3>
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__list-item">
              <NavLink className="sidebar-nav__link" to="/catalog/favorites">
                Favorites
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="sidebar__personal">
          <h3 className="sidebar__personal-title">Senior Bartender</h3>
          <p className="sidebar__personal-description">
            FlashBowl · since 2023
          </p>
        </div>
      </div>
    </aside>
  );
}

export default AsideMenu;
