import { Link } from "react-router-dom";
import logo from "../assets/aldbrew.png";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header__container">
          <div className="top-bar">
            <Link className="top-bar__logo-link" to="/">
              <img className="top-bar__logo" src={logo} alt="Logo" />
            </Link>
          </div>
        </div>
      </div>

      <nav className="nav">
        <ul className="nav-list">
          <li className="nav-item">
            <Link to="/">Welcome Page</Link>
          </li>
          <li className="nav-item">
            <Link to="/catalog">Catalog Page</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
