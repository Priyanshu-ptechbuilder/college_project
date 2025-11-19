import React, { useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function PasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const scorePassword = (pw = "") => {
    let score = 0;
    if (!pw) return 0;
    if (pw.length >= 8) score += 1;
    if (pw.length >= 12) score += 1;
    if (/[a-z]/.test(pw)) score += 1;
    if (/[A-Z]/.test(pw)) score += 1;
    if (/[0-9]/.test(pw)) score += 1;
    if (/[^A-Za-z0-9]/.test(pw)) score += 1;
    return Math.min(score, 6);
  };

  const score = useMemo(() => scorePassword(password), [password]);
  const percent = Math.round((score / 6) * 100);
  const strengthLabel = useMemo(() => {
    if (!password) return "—";
    if (score <= 1) return "Very weak";
    if (score === 2) return "Weak";
    if (score <= 4) return "Medium";
    if (score === 5) return "Strong";
    return "Very strong";
  }, [password, score]);
  const strengthColorClass = useMemo(() => {
    if (score <= 1) return "bg-red-500";
    if (score <= 3) return "bg-yellow-400";
    if (score <= 5) return "bg-green-400";
    return "bg-green-600";
  }, [score]);
  const passwordsMatch = confirm === "" || password === confirm;

  const updatePasswordAPI = async (currentPassword, newPassword, token) => {
    const res = await axios.put(
      "http://localhost:5000/api/setting/update-password",
      { currentPassword, newPassword },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return res.data;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!currentPassword) {
      setError("Enter your current password.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (score < 3 && !window.confirm("Password is weak. Continue?")) return;

    const token = localStorage.getItem("token"); // adapt if you store token elsewhere
    if (!token) {
      setError("Not authenticated. Please login.");
      // optional: redirect to login
      // navigate("/login");
      return;
    }

    setLoading(true);
    try {
      const data = await updatePasswordAPI(currentPassword, password, token);
      setSuccess(data.message || "Password updated successfully.");
      setCurrentPassword("");
      setPassword("");
      setConfirm("");
      // Optionally: log the user out or refresh token, or redirect
      // localStorage.removeItem("token");
      // navigate("/login");
    } catch (err) {
      // axios error shape may vary
      const msg =
        err?.response?.data?.message || err?.message || "Error updating password";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" mt-10 flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Change password</h2>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="current" className="block text-sm font-medium text-slate-700 mb-1">
              Current password
            </label>
            <input
              id="current"
              type={show ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="block w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
              New password
            </label>
            <div className="relative">
              <input
                id="password"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
                className="peer block w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-slate-500 hover:text-slate-700"
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-500">Minimum 8 characters. Use letters, numbers and symbols.</p>
          </div>

          <div>
            <label htmlFor="confirm" className="block text-sm font-medium text-slate-700 mb-1">
              Confirm new password
            </label>
            <input
              id="confirm"
              type={show ? "text" : "password"}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              className={`block w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                passwordsMatch ? "border-slate-200" : "border-red-300"
              }`}
            />
            {!passwordsMatch && <p className="mt-2 text-xs text-red-600">Passwords do not match.</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Strength</label>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className={`h-full transition-[width] duration-200 ${strengthColorClass}`} style={{ width: `${percent}%` }} />
            </div>
            <p className="mt-2 text-xs text-slate-600">{password ? `${strengthLabel} (${percent}%)` : "—"}</p>
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}
          {success && <div className="text-sm text-green-600">{success}</div>}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-teal-600 text-white py-2 font-medium hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update password"}
            </button>
          </div>
        </form>

        <p className="mt-4 text-xs text-slate-500">Tip: pick a passphrase or use a password manager.</p>
      </div>
    </div>
  );
}
