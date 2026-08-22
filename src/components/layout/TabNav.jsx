import { NavLink } from 'react-router-dom';

export default function TabNav() {
  return (
    <nav className="tab-nav">
      <NavLink to="/inputs" className={({ isActive }) => `tab-nav__link${isActive ? ' tab-nav__link--active' : ''}`}>
        Inputs
      </NavLink>
      <NavLink
        to="/dashboard"
        className={({ isActive }) => `tab-nav__link${isActive ? ' tab-nav__link--active' : ''}`}
      >
        Dashboard
      </NavLink>
    </nav>
  );
}
