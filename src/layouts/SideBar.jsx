import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();

  const menus = [
    { to: "/", label: "Dashboard" },
    { to: "/data-master", label: "Data Master" },
    { to: "/pengaturan", label: "Pengaturan" },
    { to: "/latihan-kasir", label: "Latihan Kasir" },
    { to: "/latihan-props", label: "Latihan Props" },
    { to: "/latihan-reusable", label: "Latihan Reusable" }
  ];

  return (
    <aside className="bg-light border-end p-3" style={{ width: "220px" }}>
      <h6 className="text-uppercase text-muted fw-bold mb-3">Menu</h6>
      <ul className="nav nav-pills flex-column gap-1">
        {menus.map((menu) => (
          <li className="nav-item" key={menu.to}>
            <Link
              to={menu.to}
              className={`nav-link text-start ${
                pathname === menu.to ? "active" : "text-dark"
              }`}
            >
              {menu.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}