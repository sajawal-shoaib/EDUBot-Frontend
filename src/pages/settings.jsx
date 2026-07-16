import { useState } from "react";
import { Sun, Moon, LogOut, Trash2 } from "lucide-react";

import { Card } from "../ui/card";
import Input from "../ui/input";
import Button from "../ui/button";
import { useAuth } from "../hooks/use-auth";
import { useTheme } from "../hooks/use-theme";
import { updateProfile } from "../services/profile.service";
import { updatePassword, deleteAccount } from "../services/auth.service";

function SettingsSection({ title, description, children }) {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      {description && (
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
      )}
      <div className="mt-6">{children}</div>
    </Card>
  );
}

function Settings() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [isSavingAccount, setIsSavingAccount] = useState(false);
  const [accountMessage, setAccountMessage] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  async function handleSaveAccount(e) {
    e.preventDefault();
    setIsSavingAccount(true);
    setAccountMessage("");

    try {
      await updateProfile({ name: name.trim(), email: email.trim() });
      setAccountMessage("Account details saved.");
    } catch (err) {
      setAccountMessage(err.message || "Couldn't save your details yet.");
    } finally {
      setIsSavingAccount(false);
    }
  }

  async function handleSavePassword(e) {
    e.preventDefault();
    setPasswordError("");
    setPasswordMessage("");

    if (!currentPassword || !newPassword) {
      setPasswordError("Fill in both password fields.");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }

    setIsSavingPassword(true);

    try {
      await updatePassword({ currentPassword, newPassword });
      setPasswordMessage("Password updated.");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      setPasswordError(err.message || "Couldn't update your password yet.");
    } finally {
      setIsSavingPassword(false);
    }
  }

  async function handleDeleteAccount() {
    const confirmed = window.confirm(
      "This will permanently delete your account and all your data. This can't be undone. Continue?"
    );
    if (!confirmed) return;

    try {
      await deleteAccount();
    } catch {
      // Fall through to logout regardless — the account deletion request was sent.
    }
    logout();
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your account, appearance, and security preferences.
        </p>
      </div>

      <SettingsSection
        title="Account"
        description="Update your name and email address."
      >
        <form onSubmit={handleSaveAccount} className="space-y-4">
          <Input
            label="Full Name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {accountMessage && (
            <p className="text-sm text-slate-500 dark:text-slate-400">{accountMessage}</p>
          )}

          <Button type="submit" isLoading={isSavingAccount}>
            Save Changes
          </Button>
        </form>
      </SettingsSection>

      <SettingsSection
        title="Appearance"
        description="Choose how EDUBot looks on your device."
      >
        <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3">
          <div className="flex items-center gap-3">
            {isDark ? (
              <Moon className="text-indigo-600" size={18} />
            ) : (
              <Sun className="text-orange-500" size={18} />
            )}
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {isDark ? "Dark Mode" : "Light Mode"}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Switch between light and dark themes.
              </p>
            </div>
          </div>

          <button
            onClick={toggleTheme}
            className={`relative h-7 w-12 flex-shrink-0 rounded-full transition ${
              isDark ? "bg-indigo-600" : "bg-slate-200"
            }`}
            aria-label="Toggle dark mode"
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white dark:bg-slate-800 shadow transition-transform ${
                isDark ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </SettingsSection>

      <SettingsSection
        title="Security"
        description="Change your password."
      >
        <form onSubmit={handleSavePassword} className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            name="currentPassword"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <Input
            label="New Password"
            type="password"
            name="newPassword"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          {passwordError && (
            <p className="text-sm text-red-600">{passwordError}</p>
          )}
          {passwordMessage && (
            <p className="text-sm text-emerald-600">{passwordMessage}</p>
          )}

          <Button type="submit" isLoading={isSavingPassword}>
            Update Password
          </Button>
        </form>
      </SettingsSection>

      <SettingsSection title="Session">
        <Button variant="outline" icon={LogOut} onClick={logout}>
          Sign Out
        </Button>
      </SettingsSection>

      <SettingsSection
        title="Danger Zone"
        description="Permanently delete your account and all associated data."
      >
        <Button variant="danger" icon={Trash2} onClick={handleDeleteAccount}>
          Delete Account
        </Button>
      </SettingsSection>

    </div>
  );
}

export default Settings;
