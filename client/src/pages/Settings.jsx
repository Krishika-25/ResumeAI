
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Lock,
  LoaderCircle,
  Save,
  CheckCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import API from "../services/api";

const Settings = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPasswords, setShowPasswords] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/auth/profile");

        setName(response.data.user.name);
        setEmail(response.data.user.email);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load profile information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const response = await API.put("/auth/profile", {
        name,
        email,
      });

      const updatedUser = response.data.user;

      setName(updatedUser.name);
      setEmail(updatedUser.email);

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setChangingPassword(true);

    try {
      const response = await API.put("/auth/change-password", {
        currentPassword,
        newPassword,
      });

      setPasswordSuccess(response.data.message);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordError(
        err.response?.data?.message ||
        "Failed to change password."
      );
    } finally {
      setChangingPassword(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] px-6 py-8 text-[#f1f1ef] md:px-10">
      <div className="mx-auto max-w-4xl">

        <button
          onClick={() => navigate("/dashboard")}
          className="mb-8 flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Account
          </p>

          <h1 className="mt-2 text-3xl font-semibold">
            Settings
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your account and security preferences.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center gap-3 rounded-xl border border-white/10 p-6 text-sm text-gray-400">
            <LoaderCircle size={18} className="animate-spin" />
            Loading settings...
          </div>
        ) : (
          <>
            {/* PROFILE INFORMATION */}
            <section className="mb-6 rounded-xl border border-white/10 bg-white/3 p-6">
              <div className="mb-6 flex items-center gap-3">
                <User size={20} />
                <h2 className="text-lg font-semibold">
                  Profile Information
                </h2>
              </div>

              <form onSubmit={handleProfileUpdate}>
                <div className="mb-5">
                  <label className="mb-2 block text-sm text-gray-400">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-lg border border-white/10 bg-[#151515] px-4 py-3 text-sm outline-none transition focus:border-white/30"
                  />
                </div>

                <div className="mb-6">
                  <label className="mb-2 block text-sm text-gray-400">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-lg border border-white/10 bg-[#151515] px-4 py-3 text-sm outline-none transition focus:border-white/30"
                  />
                </div>

                {error && (
                  <p className="mb-4 text-sm text-red-400">
                    {error}
                  </p>
                )}

                {success && (
                  <p className="mb-4 flex items-center gap-2 text-sm text-green-400">
                    <CheckCircle size={16} />
                    {success}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
                >
                  {saving ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}

                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </form>
            </section>

            {/* CHANGE PASSWORD */}
            <section className="rounded-xl border border-white/10 bg-white/3 p-6">
              <div className="mb-6 flex items-center gap-3">
                <Lock size={20} />
                <h2 className="text-lg font-semibold">
                  Change Password
                </h2>
              </div>

              <form onSubmit={handlePasswordChange}>
                <div className="mb-5">
                  <label className="mb-2 block text-sm text-gray-400">
                    Current Password
                  </label>

                  <input
                    type={showPasswords ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    className="w-full rounded-lg border border-white/10 bg-[#151515] px-4 py-3 text-sm outline-none focus:border-white/30"
                  />
                </div>

                <div className="mb-5">
                  <label className="mb-2 block text-sm text-gray-400">
                    New Password
                  </label>

                  <input
                    type={showPasswords ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full rounded-lg border border-white/10 bg-[#151515] px-4 py-3 text-sm outline-none focus:border-white/30"
                  />
                </div>

                <div className="mb-4">
                  <label className="mb-2 block text-sm text-gray-400">
                    Confirm New Password
                  </label>

                  <input
                    type={showPasswords ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full rounded-lg border border-white/10 bg-[#151515] px-4 py-3 text-sm outline-none focus:border-white/30"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setShowPasswords(!showPasswords)}
                  className="mb-5 flex items-center gap-2 text-xs text-gray-400 hover:text-white"
                >
                  {showPasswords ? <EyeOff size={15} /> : <Eye size={15} />}
                  {showPasswords ? "Hide passwords" : "Show passwords"}
                </button>

                {passwordError && (
                  <p className="mb-4 text-sm text-red-400">
                    {passwordError}
                  </p>
                )}

                {passwordSuccess && (
                  <p className="mb-4 flex items-center gap-2 text-sm text-green-400">
                    <CheckCircle size={16} />
                    {passwordSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={changingPassword}
                  className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
                >
                  {changingPassword ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Lock size={17} />
                  )}

                  {changingPassword ? "Updating..." : "Update Password"}
                </button>
              </form>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default Settings;
