import { useEffect, useState } from "react";
import { getUsers } from "../api/users";
import UserCard from "../components/UserCard";
import Pagination from "../components/Pagination";

const LIMIT = 9;

export default function Users() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState({
    users: [],
    total: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    getUsers(page, LIMIT)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page]);

  const totalPages = Math.ceil(data.total / LIMIT);

  if (loading) return <p>Memuat...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-2xl font-bold">
        Daftar Siswa
      </h2>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.users.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={setPage}
      />
    </section>
  );
}