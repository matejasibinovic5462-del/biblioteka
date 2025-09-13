import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("title");
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3001/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
    fetch("http://localhost:3001/reservations")
      .then((res) => res.json())
      .then((data) => setReservations(data));
  }, []);

  // Provera da li je knjiga zauzeta
  const isReserved = (bookId) => {
    const today = new Date().toISOString().slice(0, 10);
    return reservations.some(
      (r) => r.bookId === bookId && r.from <= today && r.to >= today
    );
  };

  const reservedUntil = (bookId) => {
    const today = new Date().toISOString().slice(0, 10);
    const res = reservations.find(
      (r) => r.bookId === bookId && r.from <= today && r.to >= today
    );
    return res ? res.to : null;
  };

  const filteredBooks = books
    .filter(
      (b) =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
    )
    .filter((b) => (filter ? b.year === Number(filter) : true))
    .sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "year") return a.year - b.year;
      return 0;
    });

  return (
    <div className="p-8 bg-gradient-to-br from-amber-700 to-amber-300 min-h-screen">
      <h2 className="text-4xl font-bold mb-8 text-amber-200">Lista knjiga</h2>
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Pretraga po naslovu ili autoru"
          className="p-2 border border-amber-700 rounded bg-amber-200 text-amber-700 placeholder-amber-700 w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="p-2 border border-amber-700 rounded bg-amber-200 text-amber-700 w-1/4"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="title">Sortiraj po naslovu</option>
          <option value="year">Sortiraj po godini</option>
        </select>
        <input
          type="number"
          placeholder="Filtriraj po godini"
          className="p-2 border border-amber-700 rounded bg-amber-200 text-amber-700 placeholder-amber-700 w-1/6"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredBooks.map((book) => {
          const reserved = isReserved(book.id);
          return (
            <div
              key={book.id}
              className={`bg-amber-200 rounded-xl shadow-lg p-4 flex flex-col items-center border-2 border-amber-500 ${
                reserved ? "opacity-60" : ""
              }`}
            >
              <img
                src={book.cover || "/vite.svg"}
                alt="Naslovna"
                className="w-32 h-48 object-cover mb-4 rounded border-2 border-amber-700"
              />
              <h3 className="text-xl font-bold text-amber-600">{book.title}</h3>
              <p className="text-amber-600">{book.author}</p>
              <p className="text-amber-600">{book.year}</p>
              {reserved ? (
                <span className="text-red-700 font-bold mb-2">
                  Zauzeta do: {reservedUntil(book.id)}
                </span>
              ) : (
                <span className="text-amber-600 font-bold mb-2">Slobodna</span>
              )}
              <button
                className={`mt-4 px-4 py-2 rounded ${
                  reserved
                    ? "bg-amber-700 text-amber-200 cursor-not-allowed"
                    : "bg-amber-700 text-amber-200 hover:bg-amber-900 hover:text-amber-300"
                } border border-amber-500 transition`}
                onClick={() => !reserved && navigate(`/books/${book.id}`)}
                disabled={reserved}
              >
                Detalji
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
