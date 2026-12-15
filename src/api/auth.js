const BASE = "https://dummyjson.com";

export async function login(username, password) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login gagal"); // LOGIN - UNSUCCESSFUL
  return data; // LOGIN - SUCCESSFUL: { accessToken, id, username, firstName, ... }
}

export async function register(payload) {
  const res = await fetch(`${BASE}/users/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Registrasi gagal");
  return data;
}