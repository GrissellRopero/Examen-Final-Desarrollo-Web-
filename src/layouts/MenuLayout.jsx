import { Link, Outlet } from "react-router-dom";
import {FaBoxOpen,FaUsers} from "react-icons/fa";
function MenuLayout() {
  return (
    <div>
      <header className="header">
        <h2>
          0192663 - Cristian Sanchez |
          0192606 - Grisell Ropero
        </h2>
      </header>
      <div className="container">
        <aside className="sidebar">
          <nav>
            <ul>
              <li>
                <Link to="/productos" className="menu-link" >
                 <FaBoxOpen className="menu-icon" />Productos</Link>
              </li>
              <li>
                <Link to="/usuarios" className="menu-link">
                  <FaUsers className="menu-icon" />Usuarios</Link>
              </li>
            </ul>
          </nav>
        </aside>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MenuLayout;