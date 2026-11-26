import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/helpers";

export default function ChangePassword() {
  const { saveToken } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: "", newPassword: "", confirm: "" });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.password || !form.newPassword) {
      toast.error("Please fill all the fields");
      return;
    }
    if (form.newPassword !== form.confirm) {
      toast.error("New passwords do not match");
      return;
    }
    if (form.newPassword === form.password) {
      toast.error("New password must be different from the old one");
      return;
    }

    setLoading(true);
    try {
      const res = await api.patch("/users/change-password", {
        password: form.password,
        newPassword: form.newPassword,
      });
      // the api sends a new token after the password changes
      if (res.data?.data?.token) saveToken(res.data.data.token);
      toast.success("Password changed successfully");
      navigate("/profile");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card mx-auto max-w-md p-6">
      <h1 className="mb-6 text-2xl font-bold">Change password</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Current password</label>
          <input className="input" type="password" name="password" value={form.password} onChange={handleChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">New password</label>
          <input className="input" type="password" name="newPassword" value={form.newPassword} onChange={handleChange} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Confirm new password</label>
          <input className="input" type="password" name="confirm" value={form.confirm} onChange={handleChange} />
        </div>
        <div className="flex gap-3">
          <button className="btn" disabled={loading}>
            {loading ? "Saving..." : "Change password"}
          </button>
          <button type="button" className="btn-light" onClick={() => navigate("/profile")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
