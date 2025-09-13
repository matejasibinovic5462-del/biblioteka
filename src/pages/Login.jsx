import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(
        `http://localhost:3001/users?username=${username}&password=${password}`
      );
      const users = await res.json();
      if (users.length > 0) {
        localStorage.setItem("user", JSON.stringify(users[0]));
        if (users[0].role === "admin") {
          navigate("/admin");
        } else {
          navigate("/books");
        }
      } else {
        setError("Pogrešno korisničko ime ili lozinka.");
      }
    } catch {
      setError("Greška pri povezivanju sa serverom.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-amber-700 to-amber-300 relative overflow-hidden">
      <div className="bg-amber-900 p-8 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-6 text-shadow-md text-shadow-amber-900 text-amber-500">
          Prijava
        </h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Korisničko ime"
            className="w-full mb-4 p-2 border border-amber-700 rounded bg-amber-400 text-amber-700 placeholder-amber-700"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Lozinka"
            className="w-full mb-4 p-2 border border-amber-700 rounded bg-amber-400 text-amber-700 placeholder-amber-700"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <div className="text-red-700 mb-2">{error}</div>}
          <button
            type="submit"
            className="w-full font-bold bg-amber-700 text-amber-300 py-2 rounded hover:bg-amber-400 hover:text-amber-700 border border-amber-700 transition"
          >
            Prijavi se
          </button>
        </form>
      </div>
    </div>
  );
}
