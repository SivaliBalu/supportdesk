import { NavLink } from "react-router-dom";
import { useAuth } from "../../utils/hooks/auth.hook";
import "./Sidebar.css";
import { sidebarMenus } from "./sidebar.config";

function Sidebar() {

  const { user } = useAuth();

  const menus = sidebarMenus[user.role];

  return (
    <aside className="sidebar">

      {menus.map((menu) => (

        <NavLink
          key={menu.id}
          to={menu.path}
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          {menu.icon} {menu.name}
        </NavLink>

      ))}

    </aside>
  );
}

export default Sidebar;