import { useEffect, useState } from "react";

export default function AdminPanel() {
  const [books, setBooks] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: "",
    author: "",
    year: "",
    description: "",
    cover: "",
  });
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
    fetch("http://localhost:3001/reservations")
      .then((res) => res.json())
      .then((data) => setReservations(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return "";
    // Simulacija upload-a: koristi lokalni path
    return URL.createObjectURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let coverUrl = form.cover;
    if (file) coverUrl = await handleUpload();
    const newBook = { ...form, year: Number(form.year), cover: coverUrl };
    if (editing) {
      await fetch(`http://localhost:3001/books/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBook),
      });
      setEditing(null);
    } else {
      await fetch("http://localhost:3001/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBook),
      });
    }
    setForm({ title: "", author: "", year: "", description: "", cover: "" });
    setFile(null);
    fetch("http://localhost:3001/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  };

  const handleEdit = (book) => {
    setEditing(book);
    setForm({
      title: book.title,
      author: book.author,
      year: book.year,
      description: book.description,
      cover: book.cover || "",
    });
    setFile(null);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:3001/books/${id}`, { method: "DELETE" });
    fetch("http://localhost:3001/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  };

  const handleReturnReservation = async (reservationId) => {
    await fetch(`http://localhost:3001/reservations/${reservationId}`, { method: "DELETE" });
    fetch("http://localhost:3001/reservations")
      .then((res) => res.json())
      .then((data) => setReservations(data));
  };

  return (
    <div className="p-8 bg-gradient-to-br from-amber-700 to-amber-300 min-h-screen relative overflow-hidden">
      {/* Dekorativni animirani krugovi */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-200 rounded-full opacity-30 blur-2xl animate-pulse" />
      <h2 className="text-4xl font-bold mb-8 text-amber-200 z-10">
        Admin Panel
      </h2>
      <form
        className="bg-amber-200 rounded-xl shadow-lg p-6 mb-8 border-2 border-amber-600 flex flex-col gap-4 max-w-xl mx-auto z-10"
        onSubmit={handleSubmit}
      >
        <h3 className="text-xl font-semibold mb-4 text-amber-600">
          {editing ? "Izmena knjige" : "Dodaj knjigu"}
        </h3>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Naslov"
          className="p-2 rounded bg-amber-200 border border-amber-600 text-amber-600 placeholder-amber-600"
        />
        <input
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Autor"
          className="p-2 rounded bg-amber-200 border border-amber-600 text-amber-600 placeholder-amber-600"
        />
        <input
          name="year"
          value={form.year}
          onChange={handleChange}
          type="number"
          placeholder="Godina"
          className="p-2 rounded bg-amber-200 border border-amber-600 text-amber-600 placeholder-amber-600"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Opis"
          className="p-2 rounded bg-amber-200 border border-amber-600 text-amber-600 placeholder-amber-600"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="p-2 rounded bg-amber-200 border border-amber-600 text-amber-600"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-amber-600 text-amber-200 rounded hover:bg-amber-700 hover:text-amber-200 border border-amber-600 transition mr-2"
        >
          {editing ? "Sačuvaj izmenu" : "Dodaj knjigu"}
        </button>
        {editing && (
          <button
            type="button"
            className="px-4 py-2 bg-amber-600 text-amber-200 rounded hover:bg-amber-200 hover:text-amber-600 border border-amber-600 transition"
            onClick={() => {
              setEditing(null);
              setForm({
                title: "",
                author: "",
                year: "",
                description: "",
                cover: "",
              });
              setFile(null);
            }}
          >
            Otkaži
          </button>
        )}
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {books.map((book) => {
          const bookReservations = reservations.filter(r => r.bookId == book.id);
          return (
            <div
              key={book.id}
              className="bg-amber-200 rounded-xl shadow-lg p-4 flex flex-col items-center border-2 border-amber-600"
            >
              <img
                src={book.cover || "/vite.svg"}
                alt="Naslovna"
                className="w-32 h-48 object-cover mb-4 rounded border-2 border-amber-600"
              />
              <h3 className="text-xl font-bold text-amber-600">{book.title}</h3>
              <p className="text-amber-600">{book.author}</p>
              <p className="text-amber-600">{book.year}</p>
              <p className="mb-2 text-amber-600">{book.description}</p>
              {bookReservations.length > 0 && (
                <div className="w-full mb-2">
                  <h4 className="text-lg font-semibold text-amber-700 mb-2">Rezervacije:</h4>
                  <ul className="space-y-2">
                    {bookReservations.map(res => (
                      <li key={res.id} className="flex justify-between items-center bg-amber-200 rounded p-2 border border-amber-500">
                        <span className="text-amber-700">Korisnik: {res.userId} | Od: {res.from} | Do: {res.to}</span>
                        <button className="ml-2 px-2 py-1 bg-red-600 text-amber-200 rounded hover:bg-red-800 border border-amber-600 transition" onClick={() => handleReturnReservation(res.id)}>Vrati knjigu</button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex gap-2">
                <button
                  className="px-3 py-1 bg-amber-600 text-amber-200 rounded hover:bg-amber-700 hover:text-amber-200 border border-amber-600 transition"
                  onClick={() => handleEdit(book)}
                >
                  Izmeni
                </button>
                <button
                  className="px-3 py-1 bg-red-600 text-amber-200 rounded hover:bg-red-800 border border-amber-600 transition"
                  onClick={() => handleDelete(book.id)}
                >
                  Obriši
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
