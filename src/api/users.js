const BASE = "https://dummyjson.com";

export async function getUsers(page = 1, limit = 9) {
  const skip = (page - 1) * limit;
  const res = await fetch(`${BASE}/users?limit=${limit}&skip=${skip}`);
  if (!res.ok) throw new Error("Gagal memuat data user");
  return res.json(); // { users, total, skip, limit }
}

export async function getUser(id, token) {
  const res = await fetch(`${BASE}/users/${id}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error("User tidak ditemukan");
  return res.json();
}