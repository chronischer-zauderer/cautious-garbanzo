import React from "react";
import { NavLink } from "react-router-dom";
import "./header.css";

function Header() {
  return (
    <header className="site-header" role="banner">
      <div className="site-header__inner">
        <h1 className="site-logo">AgroSense</h1>
        <nav className="site-nav" aria-label="Navegación principal">
          <NavLink to="/" end className={({ isActive }) => `site-nav__link${isActive ? " active" : ""}`}>
            Inicio
          </NavLink>
          <NavLink to="/login" className={({ isActive }) => `site-nav__link${isActive ? " active" : ""}`}>
            Iniciar sesión
          </NavLink>
          <NavLink to="/register" className={({ isActive }) => `site-nav__link site-nav__cta${isActive ? " active" : ""}`}>
            Comenzar
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;