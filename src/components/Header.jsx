import { Link, NavLink } from "react-router-dom";
import logo from "../assets/aldbrew.png";

function Header({ onOpen }) {
  return (
    <header className="header">
      <div className="header__container">
        <Link className="top-bar__logo-link" to="/">
          <img className="top-bar__logo" src={logo} alt="Logo" />
        </Link>

        <div className="nav-actions">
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

          <div className="top-bar">
            <div className="top-bar__icons">
              <Link
                className="icon burger-menu"
                to="#"
                onClick={(event) => {
                  event.preventDefault();
                  onOpen();
                }}
              >
                <img src="/images/icons/menu-navigation.svg" alt="Open menu" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
