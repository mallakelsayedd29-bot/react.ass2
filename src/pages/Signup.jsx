import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { getErrorMessage } from "../utils/helpers";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    dateOfBirth: "",
    gender: "male",
    password: "",
    rePassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (form.name.trim().length < 3) newErrors.name = "Name must be at least 3 characters";
    if (form.username.trim().length < 3) newErrors.username = "Username must be at least 3 characters";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W).{8,}$/.test(form.password))
      newErrors.password = "At least 8 characters with uppercase, lowercase, a number and a symbol";
    if (form.password !== form.rePassword) newErrors.rePassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await api.post("/users/signup", form);
      toast.success("Account created, you can login now");
      navigate("/login");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card mx-auto max-w-md p-6">
      <h1 className="mb-1 text-2xl font-bold">Create account</h1>
      <p className="mb-6 text-sm text-slate-500">Join Linked Posts and start sharing</p>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Field label="Full name" error={errors.name}>
          <input className="input" name="name" value={form.name} onChange={handleChange} placeholder="Ahmed Ali" />
        </Field>

        <Field label="Username" error={errors.username}>
          <input className="input" name="username" value={form.username} onChange={handleChange} placeholder="ahmed_ali" />
        </Field>

        <Field label="Email" error={errors.email}>
          <input className="input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Date of birth" error={errors.dateOfBirth}>
            <input className="input" type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} />
          </Field>
          <Field label="Gender">
            <select className="input" name="gender" value={form.gender} onChange={handleChange}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </Field>
        </div>

        <Field label="Password" error={errors.password}>
          <input className="input" type="password" name="password" value={form.password} onChange={handleChange} />
        </Field>

        <Field label="Confirm password" error={errors.rePassword}>
          <input className="input" type="password" name="rePassword" value={form.rePassword} onChange={handleChange} />
        </Field>

        <button className="btn w-full" disabled={loading}>
          {loading ? "Creating account..." : "Sign up"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-brand-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
