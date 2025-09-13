
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [msg, setMsg] = useState("");
  const [reservations, setReservations] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://localhost:3001/books/${id}`)
      .then((res) => res.json())
      .then((data) => setBook(data));
    fetch("http://localhost:3001/reservations")
      .then((res) => res.json())
      .then((data) => setReservations(data));
  }, [id]);

  if (!book)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Učitavanje...
      </div>
    );

  // Provera da li je knjiga trenutno zauzeta
  const isReserved = () => {
    const today = new Date().toISOString().slice(0, 10);
    return reservations.some(
      (r) => r.bookId == book.id && r.from <= today && r.to >= today
    );
  };
  const reservedUntil = () => {
    const today = new Date().toISOString().slice(0, 10);
    const res = reservations.find(
      (r) => r.bookId == book.id && r.from <= today && r.to >= today
    );
    return res ? res.to : null;
  };

  const handleReserve = async () => {
    if (!from || !to) {
      setMsg("Popunite oba datuma.");
      return;
    }
    if (isReserved()) {
      setMsg("Knjiga je trenutno zauzeta.");
      return;
    }
    const reservation = {
      userId: user.id,
      bookId: book.id,
      from,
      to,
    };
    await fetch("http://localhost:3001/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservation),
    });
    setMsg("Rezervacija uspešna!");
    setTimeout(() => navigate("/reservations", { replace: true }), 1200);
  };

  return (
    
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-amber-700 to-amber-300">
                 <div className="absolute top-50 left-0 w-72 h-72 bg-amber-200 rounded-full opacity-30 blur-2xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-800 rounded-full opacity-30 blur-2xl animate-pulse" />

      <div className="bg-amber-200 p-8 rounded-xl shadow-lg w-96 border-2 border-amber-600">
        <img
          src={book.cover || "/vite.svg"}
          alt="Naslovna"
          className="w-40 h-60 object-cover mb-4 rounded border-2 border-amber-600"
        />
        <h2 className="text-2xl font-bold mb-2 text-amber-600">
          {book.title}
        </h2>
        <p className="text-amber-600 mb-2">Autor: {book.author}</p>
        <p className="text-amber-600 mb-2">Godina: {book.year}</p>
        <p className="mb-4 text-amber-600">{book.description}</p>
        <div className="mb-4">
          <label className="block mb-1 text-amber-600">Od:</label>
          <input
            type="date"
            className="w-full p-2 border border-amber-600 rounded mb-2 bg-amber-200 text-amber-600"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            disabled={isReserved()}
          />
          <label className="block mb-1 text-amber-600">Do:</label>
          <input
            type="date"
            className="w-full p-2 border border-amber-600 rounded bg-amber-200 text-amber-600"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            disabled={isReserved()}
          />
        </div>
        {isReserved() && (
          <div className="mb-2 text-red-700 font-bold">Knjiga je zauzeta do {reservedUntil()}</div>
        )}
        {msg && <div className="mb-2 text-amber-600">{msg}</div>}
        <button
          className={`bg-amber-600 text-amber-200 px-4 py-2 rounded border border-amber-600 transition ${isReserved() ? 'opacity-60 cursor-not-allowed' : 'hover:bg-amber-800 hover:text-amber-200'}`}
          onClick={handleReserve}
          disabled={isReserved()}
        >
          Rezerviši
        </button>
      </div>
    </div>
  );
}
