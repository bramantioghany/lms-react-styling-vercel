export default function Pagination({ page, totalPages, onChange }) {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-2">
      <button disabled={page === 1} onClick={() => onChange(page - 1)}
        className="rounded-lg border px-3 py-2 disabled:opacity-40">Prev</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button key={n} onClick={() => onChange(n)}
          className={`rounded-lg px-3 py-2 ${
            n === page ? "bg-brand-600 text-white" : "border hover:bg-brand-50"
          }`}>{n}</button>
      ))}
      <button disabled={page === totalPages} onClick={() => onChange(page + 1)}
        className="rounded-lg border px-3 py-2 disabled:opacity-40">Next</button>
    </div>
  );
}