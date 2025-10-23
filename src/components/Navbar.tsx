import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-lg font-bold cursor-pointer" onClick={() => navigate("/")}>
        📝 Blog Management
      </h1>
      <div className="space-x-4">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "underline" : "")}
        >
          Trang chủ
        </NavLink>
        <NavLink
          to="/create"
          className={({ isActive }) => (isActive ? "underline" : "")}
        >
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
}
