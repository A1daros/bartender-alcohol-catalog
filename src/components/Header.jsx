import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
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
