import Spinner from "./Spinner";

export default function Loading({ text = "Memuat data..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-500">
      <Spinner />
      <p>{text}</p>
    </div>
  );
}