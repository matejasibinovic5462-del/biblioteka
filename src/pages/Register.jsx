import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!username || !password) {
      setError("Popunite sva polja.");
      return;
    }
    try {
      // Provera da li korisnik već postoji
      const res = await fetch(
        `http://localhost:3001/users?username=${username}`
      );
      const users = await res.json();
      if (users.length > 0) {
        setError("Korisničko ime je zauzeto.");
        return;
      }
      // Dodavanje korisnika
      const newUser = {
        username,
        password,
        role: "user",
      };
      await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      setSuccess("Uspešna registracija! Preusmeravam na prijavu...");
      setTimeout(() => navigate("/login", { replace: true }), 1500);
    } catch {
      setError("Greška pri povezivanju sa serverom.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-amber-300 to-amber-700 relative overflow-hidden">
      <div className="bg-amber-200 p-8 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-6 text-shadow-md text-shadow-amber-500 text-amber-900">
          Registracija
        </h2>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Korisničko ime"
            className="w-full mb-4 p-2 border border-amber-300 rounded bg-amber-700 text-amber-500 placeholder-amber-200"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Lozinka"
            className="w-full mb-4 p-2 border border-amber-300 rounded bg-amber-700 text-amber-500 placeholder-amber-200"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <div className="text-red-700 mb-2">{error}</div>}
          {success && <div className="text-brown-dark mb-2">{success}</div>}
          <button
            type="submit"
            className="w-full font-bold bg-amber-400 text-amber-800 py-2 rounded hover:bg-amber-800 hover:text-amber-200 border border-amber-800 transition"
          >
            Registruj se
          </button>
        </form>
      </div>
    </div>
  );
}
