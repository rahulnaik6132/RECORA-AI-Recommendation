import React, { useEffect, useState } from "react";

const DEFAULT_SETTINGS = {
  allowAdult: false,
  allowAccident: false,
   enableNews: true, 
};

const API_URL = "http://localhost:5000/api/auth";

export default function Admin() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);
  const [loginHistory, setLoginHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("adminSettings");
    if (stored) {
      setSettings(JSON.parse(stored));
    }

    // Fetch login history and users
    fetchLoginHistory();
    fetchUsers();
  }, []);

  const fetchLoginHistory = async () => {
    try {
      const res = await fetch(`${API_URL}/login-history`);
      const data = await res.json();
      setLoginHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch login history:", err);
      setLoginHistory([]);
    } finally {
      setLoadingHistory(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/users`);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch users:", err);
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleBlockUser = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/users/${userId}/block`, {
        method: "PUT",
      });
      if (res.ok) {
        setUsers(users.map(u => u._id === userId ? { ...u, isBlocked: true } : u));
      }
    } catch (err) {
      console.error("Failed to block user:", err);
    }
  };

  const handleUnblockUser = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/users/${userId}/unblock`, {
        method: "PUT",
      });
      if (res.ok) {
        setUsers(users.map(u => u._id === userId ? { ...u, isBlocked: false } : u));
      }
    } catch (err) {
      console.error("Failed to unblock user:", err);
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      time: date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };
  };

  const saveSettings = () => {
    localStorage.setItem("adminSettings", JSON.stringify(settings));
    window.dispatchEvent(new Event("adminSettingsUpdated"));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="min-h-screen bg-mesh transition-colors relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 right-20 w-64 h-64 bg-red-500/15 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-10">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-fade-in-up">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="text-3xl">{'\u{2699}'}</span>
              <span className="gradient-text">Admin Panel</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Manage content settings and user access
            </p>
          </div>

          <button
            onClick={saveSettings}
            className="px-6 py-3 rounded-xl font-semibold text-white
                       bg-gradient-to-r from-indigo-600 to-purple-600
                       hover:shadow-glow-lg transition-all duration-300
                       hover:-translate-y-0.5 flex items-center gap-2"
          >
            <span>{'\u{1F4BE}'}</span>
            Save Changes
          </button>
        </div>

        {/* Success Message */}
        {saved && (
          <div className="mb-6 p-4 rounded-xl glass-subtle border border-green-500/20
                          text-green-600 dark:text-green-400 flex items-center gap-3
                          animate-fade-in">
            <span className="text-xl">{'\u{2705}'}</span>
            <span className="font-medium">Settings saved successfully!</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* CONTENT CONTROLS */}
          <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500
                              flex items-center justify-center text-lg text-white">
                {'\u{1F6E1}'}
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Content Controls
              </h2>
            </div>

            <div className="space-y-1">
              <AdminToggle
                icon={'\u{1F51E}'}
                label="Allow 18+ Content"
                description="Show adult content in news feeds"
                value={settings.allowAdult}
                onToggle={() => toggle("allowAdult")}
              />

              <AdminToggle
                icon={'\u{26A0}'}
                label="Allow Accident / Violence News"
                description="Display news with violent content"
                value={settings.allowAccident}
                onToggle={() => toggle("allowAccident")}
              />
            </div>
          </div>

          {/* USER MANAGEMENT */}
          <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500
                                flex items-center justify-center text-lg text-white">
                  {'\u{1F465}'}
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  User Management
                </h2>
              </div>
              <span className="px-3 py-1 text-xs font-semibold rounded-full
                             bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                {users.length} users
              </span>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {loadingUsers ? (
                <div className="text-center py-6">
                  <div className="w-6 h-6 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-2" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">Loading users...</p>
                </div>
              ) : users.length === 0 ? (
                <div className="text-center py-6">
                  <span className="text-3xl block mb-2">{'\u{1F4ED}'}</span>
                  <p className="text-sm text-gray-500 dark:text-gray-400">No users found</p>
                </div>
              ) : (
                users.map((user) => (
                  <div
                    key={user._id}
                    className="flex items-center justify-between py-3 px-4 rounded-xl
                               hover:bg-gray-100/50 dark:hover:bg-gray-800/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold
                                      ${user.isBlocked
                                        ? "bg-gradient-to-br from-red-500 to-orange-500"
                                        : "bg-gradient-to-br from-blue-500 to-indigo-500"}`}>
                        {(user.name || "U")[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                          {user.name}
                          {user.isBlocked && (
                            <span className="px-2 py-0.5 text-xs font-semibold rounded-full
                                           bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
                              Blocked
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => user.isBlocked ? handleUnblockUser(user._id) : handleBlockUser(user._id)}
                      className={`px-4 py-2 rounded-xl font-medium text-sm transition-all
                                ${user.isBlocked
                                  ? "bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20"
                                  : "bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20"}`}
                    >
                      {user.isBlocked ? "Unblock" : "Block"}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* LOGIN HISTORY */}
        <div className="glass-card p-6 mt-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500
                              flex items-center justify-center text-lg text-white">
                {'\u{1F4C5}'}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  User Login History
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Track all user login activities
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchLoginHistory}
                className="px-4 py-2 rounded-xl font-medium text-indigo-600 dark:text-indigo-400
                           bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors
                           flex items-center gap-2"
              >
                <span>{'\u{1F504}'}</span>
                Refresh
              </button>
              <span className="px-3 py-1 text-xs font-semibold rounded-full
                             bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                {loginHistory.length} logins
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            {loadingHistory ? (
              <div className="text-center py-10">
                <div className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400">Loading login history...</p>
              </div>
            ) : loginHistory.length === 0 ? (
              <div className="text-center py-10">
                <span className="text-4xl block mb-3">{'\u{1F4ED}'}</span>
                <p className="text-gray-500 dark:text-gray-400">No login history yet</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      User
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Email
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Action
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Date
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loginHistory.map((entry, i) => {
                    const { date, time } = formatDateTime(entry.loginTime);
                    const isRegister = entry.action === "register";
                    return (
                      <tr
                        key={entry._id || i}
                        className="border-b border-gray-100 dark:border-gray-800 hover:bg-purple-500/5 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold
                                            ${isRegister
                                              ? "bg-gradient-to-br from-green-500 to-emerald-500"
                                              : "bg-gradient-to-br from-indigo-500 to-purple-500"}`}>
                              {(entry.name || "U")[0].toUpperCase()}
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {entry.name || "Unknown"}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">
                          {entry.email || "N/A"}
                        </td>
                        <td className="py-4 px-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                                         ${isRegister
                                           ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20"
                                           : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"}`}>
                            <span>{isRegister ? '\u{1F389}' : '\u{1F511}'}</span>
                            {isRegister ? "Register" : "Login"}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">
                          {date}
                        </td>
                        <td className="py-4 px-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                                         bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                            <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                            {time}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

/* TOGGLE COMPONENT */
function AdminToggle({ icon, label, description, value, onToggle }) {
  return (
    <div className="flex items-center justify-between py-4 px-4 rounded-xl
                    hover:bg-gray-100/50 dark:hover:bg-gray-800/30 transition-colors group">
      <div className="flex items-center gap-4">
        <span className="text-xl">{icon}</span>
        <div>
          <span className="font-medium text-gray-900 dark:text-white block">
            {label}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {description}
          </span>
        </div>
      </div>

      <button
        onClick={onToggle}
        className={`relative w-14 h-8 rounded-full transition-all duration-300
                    ${value
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 shadow-glow'
                      : 'bg-gray-200 dark:bg-gray-700'
                    }`}
      >
        <div
          className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md
                      transition-all duration-300
                      ${value ? 'left-7' : 'left-1'}`}
        />
      </button>
    </div>
  );
}
