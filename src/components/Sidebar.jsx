import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>LUMIÈRE</h2>
      <nav>
        <NavLink to="/" end>
          <i className="fas fa-chart-line"></i> <span>Overview</span>
        </NavLink>
        <NavLink to="/products">
          <i className="fas fa-box"></i> <span>Products</span>
        </NavLink>
        <NavLink to="/analytics">
          <i className="fas fa-chart-bar"></i> <span>Analytics</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;