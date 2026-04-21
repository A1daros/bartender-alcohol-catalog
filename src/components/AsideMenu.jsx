import { Link, NavLink } from "react-router-dom";
import logo from "../assets/aldbrew.png";

function AsideMenu() {
  return (
    <aside className="sidebar">
      <div className="container">
        <div className="sidebar-top">
          <Link className="" to="/">
            <img className="" src={logo} alt="Logo" />
          </Link>
          <h2 className="sidebar__title">AldBrew</h2>
          <h3 className="sidebar__slogan">From Azeroth to your Glass</h3>
        </div>

        <div className="sidebar-nav">
          <h3 className="sidebar-nav__title">Navigation</h3>
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__list-item">
              <NavLink to="/">Home</NavLink>
            </li>
            <li className="sidebar-nav__list-item">
              <NavLink to="catalog">Catalog</NavLink>
            </li>
          </ul>
          <h3 className="sidebar-nav__title">Categories</h3>
          <ul className="sidebar-nav__list">
            <li className="sidebar-nav__list-item">
              <NavLink to="/">Whiskey</NavLink>
            </li>
            <li className="sidebar-nav__list-item">
              <NavLink to="/">Gin</NavLink>
            </li>
            <li className="sidebar-nav__list-item">
              <NavLink to="/">Rum</NavLink>
            </li>
            <li className="sidebar-nav__list-item">
              <NavLink to="/">Tequila</NavLink>
            </li>
          </ul>
          <h3 className="sidebar-nav__title">Personal</h3>
          <NavLink to="/">Favorites</NavLink>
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
