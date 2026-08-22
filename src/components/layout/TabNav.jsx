import { NavLink } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

export default function TabNav() {
  const { logout } = useAuth();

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
      <button type="button" className="tab-nav__link tab-nav__link--logout" onClick={logout}>
        Log Out
      </button>
    </nav>
  );
}
