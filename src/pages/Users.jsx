import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "user",
  });

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await fetch(`http://localhost:3001/users/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditing(null);
    } else {
      await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setForm({ username: "", password: "", role: "user" });
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  };

  const handleEdit = (user) => {
    setEditing(user);
    setForm({
      username: user.username,
      password: user.password,
      role: user.role,
    });
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:3001/users/${id}`, { method: "DELETE" });
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  };

  return (
    <div className="p-8 bg-gradient-to-br from-amber-300 to-amber-700 min-h-screen relative overflow-hidden">
      {/* Dekorativni animirani krugovi */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-200 rounded-full opacity-30 blur-2xl animate-pulse" />
      <h2 className="text-4xl font-bold mb-8 text-amber-700 z-10">Korisnici</h2>
      <form
        className="bg-amber-200 rounded-xl shadow-lg p-6 mb-8 border-2 border-amber-600 flex flex-col gap-4 max-w-xl mx-auto z-10"
        onSubmit={handleSubmit}
      >
        <h3 className="text-xl font-semibold mb-4 text-amber-600">
          {editing ? "Izmena korisnika" : "Dodaj korisnika"}
        </h3>
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Korisničko ime"
          className="p-2 rounded bg-amber-200 border border-amber-600 text-amber-600 placeholder-amber-600"
        />
        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          type="password"
          placeholder="Lozinka"
          className="p-2 rounded bg-amber-200 border border-amber-600 text-amber-600 placeholder-amber-600"
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="p-2 rounded bg-amber-200 border border-amber-600 text-amber-600"
        >
          <option value="user">Korisnik</option>
          <option value="admin">Administrator</option>
        </select>
        <button
          type="submit"
          className="px-4 py-2 bg-amber-600 text-amber-200 rounded hover:bg-amber-200 hover:text-amber-600 border border-amber-600 transition mr-2"
        >
          {editing ? "Sačuvaj izmenu" : "Dodaj korisnika"}
        </button>
        {editing && (
          <button
            type="button"
            className="px-4 py-2 bg-amber-600 text-amber-200 rounded hover:bg-amber-200 hover:text-amber-600 border border-amber-600 transition"
            onClick={() => {
              setEditing(null);
              setForm({ username: "", password: "", role: "user" });
            }}
          >
            Otkaži
          </button>
        )}
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-amber-200 rounded-xl shadow-lg p-4 flex flex-col items-center border-2 border-amber-600"
          >
            <h3 className="text-xl font-bold text-amber-600">
              {user.username}
            </h3>
            <p className="text-amber-600">Uloga: {user.role}</p>
            <div className="flex gap-2 mt-2">
              <button
                className="px-3 py-1 bg-amber-600 text-amber-200 rounded hover:bg-amber-200 hover:text-amber-600 border border-amber-600 transition"
                onClick={() => handleEdit(user)}
              >
                Izmeni
              </button>
              <button
                className="px-3 py-1 bg-red-700 text-amber-200 rounded hover:bg-red-800 border border-amber-600 transition"
                onClick={() => handleDelete(user.id)}
              >
                Obriši
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
