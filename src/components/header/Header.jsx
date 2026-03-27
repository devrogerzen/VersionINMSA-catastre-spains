import { NavLink } from "react-router-dom";
import "./Header.css";

export const Header = () => {
  return (
    <header className="header">
      <div className="header__brand">
        <div className="header__logo-container">
          <img className="header__logo" src="/logo_inmsa-dark.png" alt="Logo Inmsa Real State" />
        </div>
        <span className="header__title">
          Catastro <span>España</span>
        </span>
      </div>

      <nav className="header__nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "header__nav-link header__nav-link--active" : "header__nav-link"
          }
        >
          Consultas
        </NavLink>
        <NavLink
          to="/upload"
          className={({ isActive }) =>
            isActive ? "header__nav-link header__nav-link--active" : "header__nav-link"
          }
        >
          Carga Masiva XML
        </NavLink>
      </nav>

      <div className="header__panel-user-group">
        <span className="header__user-name">Open User</span>
        <div className="header__avatar" title="Open User">OU</div>
        <button className="header__logout">Salir</button>
      </div>
    </header>
  );
};
