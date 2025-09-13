import { useEffect, useState } from "react";

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch("http://localhost:3001/reservations")
      .then((res) => res.json())
      .then((data) => setReservations(data));
    fetch("http://localhost:3001/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const getBook = (id) => books.find((b) => b.id === id);
  const getUser = (id) => users.find((u) => u.id === id);

  const myReservations =
    user.role === "admin"
      ? reservations
      : reservations.filter((r) => r.userId === user.id);

  return (
    <div className="p-8 bg-gradient-to-br from-amber-700 to-amber-300 relative overflow-hidden min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-amber-200">
        Moje rezervacije
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myReservations.map((r) => (
          <div
            key={r.id}
            className="bg-amber-200 rounded-xl shadow p-4 border-2 border-amber-600"
          >
            <h3 className="text-xl font-semibold mb-2 text-amber-600">
              {getBook(r.bookId)?.title}
            </h3>
            <p className="text-amber-700">
              Korisnik: {getUser(r.userId)?.username}
            </p>
            <p className="text-amber-700">Od: {r.from}</p>
            <p className="text-amber-700">Do: {r.to}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
