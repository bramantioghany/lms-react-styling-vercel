import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Mengarahkan user ke halaman dashboard
  const from = location.state?.from?.pathname || "/dashboard";

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(form.username, form.password);

      // Mengarahkan user setelah sukses login
      navigate(from, { replace: true });

    } catch (err) {
      console.error("Login failed:", err);
      setError(err.message || "Login gagal. Silakan coba lagi.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-xl border bg-white p-6 shadow-sm">

        <h2 className="text-2xl font-bold">Sign In</h2>

        <p className="mt-1 text-sm text-slate-500">
          Demo: emilys / emilyspass
        </p>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
            required
            autoComplete="username"
            className="w-full rounded-lg border px-3 py-2"
          />

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
            autoComplete="current-password"
            className="w-full rounded-lg border px-3 py-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-brand-600 py-2 font-medium text-white disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Sign In"}
          </button>

        </form>

        <p className="mt-4 text-center text-sm">
          Belum punya akun?{" "}
          <Link to="/register" className="text-brand-600">
            Daftar
          </Link>
        </p>

      </div>
    </section>
  );
}
