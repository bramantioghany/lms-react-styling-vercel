const BASE_URL = "https://dummyjson.com";

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request gagal (${res.status})`);
  }
  return res.json();
}