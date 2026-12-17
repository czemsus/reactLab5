import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

export default function Layout() {
  return (
    <div>
      <nav className="navbar">
        <NavLink to="/" className="nav-link">
          Strona główna
        </NavLink>
        <NavLink to="/blog" className="nav-link">
          Blog
        </NavLink>
        <NavLink to="/dodaj" className="nav-link">
          Dodaj artykuł
        </NavLink>
      </nav>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
