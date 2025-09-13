import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-amber-500 flex items-center justify-between px-8 py-4 px-bottom-6 border-b-4 border-amber-700  ">
      <div className="flex gap-6 items-center">
        <Link to="/" className="text-xl font-bold text-shadow-sm text-shadow-neutral-700 text-amber-700">Biblioteka</Link>
        {user && <Link to="/books" className="text-amber-800 text-shadow-xs text-shadow-neutral-700 hover:underline">Knjige</Link>}
        {user && <Link to="/reservations" className="text-amber-800 text-shadow-xs text-shadow-neutral-700 hover:underline">Rezervacije</Link>}
        {user?.role === "admin" && <>
          <Link to="/admin" className="text-red-600 text-shadow-xs text-shadow-neutral-700 hover:underline">Admin Panel</Link>
          <Link to="/users" className="text-amber-900 text-shadow-xs text-shadow-neutral-700 hover:underline">Korisnici</Link>
        </>}
      </div>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <span className="text-gray-700">{user.username} ({user.role})</span>
            <button onClick={handleLogout} className="text-amber-200 bg-amber-700 px-3 py-1 rounded hover:bg-amber-800 transition-colors">Odjava</button>
          </>
        ) : (
          <>
            <Link to="/login" className=" text-amber-900 text-shadow-xs text-shadow-neutral-700 hover:underline">Prijava</Link>
            <Link to="/register" className="text-green-900 text-shadow-xs text-shadow-neutral-700 hover:underline">Registracija</Link>
          </>
        )}
      </div>
    </nav>
  );
}