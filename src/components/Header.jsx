import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="space-y-1">
      <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900">
        Task App
      </h1>
      <nav className="flex gap-4 pt-2">
        <Link
          to="/"
          className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
            isActive("/")
              ? "bg-orange-500 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Task App
        </Link>
        <Link
          to="/tasks"
          className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
            isActive("/tasks")
              ? "bg-orange-500 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          All Tasks
        </Link>
      </nav>
    </header>
  );
}
