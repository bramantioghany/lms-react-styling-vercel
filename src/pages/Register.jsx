import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth";
import Button from "../components/Button";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  username: "",
  password: "",
  confirmPassword: "",
};

function validate(form) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = "Nama depan wajib diisi";
  if (!form.lastName.trim()) errors.lastName = "Nama belakang wajib diisi";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Format email tidak valid";
  if (form.username.trim().length < 3) errors.username = "Username minimal 3 karakter";
  if (form.password.length < 6) errors.password = "Password minimal 6 karakter";
  if (form.confirmPassword !== form.password) errors.confirmPassword = "Konfirmasi password tidak sama";
  return errors;
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    const found = validate(form);
    if (Object.keys(found).length > 0) {
      setErrors(found); // REGISTER - UNSUCCESSFUL
      return;
    }

    setLoading(true);
    try {
      const { confirmPassword, ...payload } = form;
      await register(payload);
      setSuccess(true); // REGISTER - SUCCESSFUL
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "firstName", label: "Nama depan", type: "text" },
    { name: "lastName", label: "Nama belakang", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "username", label: "Username", type: "text" },
    { name: "password", label: "Password", type: "password" },
    { name: "confirmPassword", label: "Konfirmasi password", type: "password" },
  ];

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold">Daftar Akun</h2>

        {success && (
          <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            Registrasi berhasil! Mengarahkan ke halaman login...
          </p>
        )}
        {apiError && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{apiError}</p>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {fields.map((f) => (
            <div key={f.name}>
              <label htmlFor={f.name} className="mb-1 block text-sm font-medium">
                {f.label}
              </label>
              <input
                id={f.name}
                name={f.name}
                type={f.type}
                value={form[f.name]}
                onChange={handleChange}
                className={`w-full rounded-lg border px-3 py-2 ${
                  errors[f.name] ? "border-red-500" : "border-slate-300"
                }`}
              />
              {errors[f.name] && (
                <p className="mt-1 text-xs text-red-600">{errors[f.name]}</p>
              )}
            </div>
          ))}

          <Button type="submit" disabled={loading || success} className="w-full">
            {loading ? "Memproses..." : "Daftar"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm">
          Sudah punya akun? <Link to="/login" className="text-brand-600">Sign In</Link>
        </p>
      </div>
    </section>
  );
}