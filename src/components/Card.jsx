export default function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={`rounded-xl border bg-white p-5 shadow-sm ${
        hover ? "transition hover:shadow-md" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}