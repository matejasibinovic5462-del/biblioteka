export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-amber-700 to-amber-300 relative overflow-hidden">
      {/* Dekorativni krugovi u braon nijansama */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-200 rounded-full opacity-30 blur-2xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-800 rounded-full opacity-30 blur-2xl animate-pulse" />

      <div className="z-10 flex flex-col items-center">
        <h1 className="text-5xl font-extrabold mb-6 text-amber-800 drop-shadow-lg tracking-tight">
          Dobrodošli u Biblioteku
        </h1>
        <p className="text-xl text-amber-200 mb-4 font-medium">
          Pronađite, rezervišite i uživajte u knjigama!
        </p>
        <a
          href="/books"
          className="px-6 py-3 bg-amber-200 text-amber-800 rounded-lg shadow-lg hover:scale-105 transition-transform font-semibold mt-2 border-2 border-amber-700"
        >
          Pretraži knjige
        </a>
        <img
          src="slike/pocetna.jpg"
          alt="Library"
          className="w-80 mt-15 rounded-xl shadow-2xl border-amber-200"
        />
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 text-amber-900 text-shadow-xs text-shadow-black text-sm w-full text-center z-10">
        © 2025 Biblioteka. Sva prava zadržana.
      </footer>
    </div>
  );
}
