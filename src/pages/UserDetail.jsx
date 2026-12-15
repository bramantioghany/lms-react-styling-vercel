import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUser } from "../api/users";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getUser(id)
      .then(setUser)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-8">Memuat...</p>;
  if (error) return <p className="p-8 text-red-600">{error}</p>;

  const rows = [
    ["Email", user.email],
    ["Telepon", user.phone],
    ["Usia", user.age],
    ["Perusahaan", user.company?.name],
    ["Jabatan", user.company?.title],
    ["Kota", `${user.address?.city}, ${user.address?.state}`],
  ];

  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/" className="text-sm font-medium text-brand-600">← Kembali</Link>
      <div className="mt-4 rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <img src={user.image} alt={user.firstName} className="h-24 w-24 rounded-full bg-brand-50" />
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold">{user.firstName} {user.lastName}</h2>
            <p className="text-slate-500">@{user.username}</p>
          </div>
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs uppercase text-slate-500">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}