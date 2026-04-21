import { Link, NavLink } from "react-router-dom";
import logo from "../assets/aldbrew.png";

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <div className="top-bar">
          <Link className="top-bar__logo-link" to="/">
            <img className="top-bar__logo" src={logo} alt="Logo" />
          </Link>
          <div className="top-bar__icons">
            <Link className="fas fa-shopping-cart" to="/cart"></Link>
          </div>
        </div>

        <nav className="nav">
          <ul className="nav__list">
            <li className="nav__item">
              <NavLink className="nav__link" to="/">
                Welcome Page
              </NavLink>
            </li>
            <li className="nav__item">
              <NavLink className="nav__link" to="/catalog">
                Catalog Page
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
