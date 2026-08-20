import { NavLink } from 'react-router-dom';

export default function CategoryNav({ categories }) {
  return (
    <nav className="category-nav">
      {categories.map((category) => (
        <NavLink
          key={category.key}
          to={`/dashboard/${category.key}`}
          className={({ isActive }) => `category-nav__link${isActive ? ' category-nav__link--active' : ''}`}
        >
          {category.label}
        </NavLink>
      ))}
    </nav>
  );
}
