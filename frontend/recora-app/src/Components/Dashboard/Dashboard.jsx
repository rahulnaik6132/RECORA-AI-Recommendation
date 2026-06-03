import React from "react";

export default function Dashboard({ userName, onSignOut }) {
  const stats = {
    totalLogins: 18,
    lastLogin: "16 Dec 2025, 10:42 AM",
    activeSessions: 1,
  };

  const history = [
    { date: "16 Dec 2025", time: "10:42 AM", device: "Chrome / Windows", status: "success" },
    { date: "15 Dec 2025", time: "9:18 PM", device: "Edge / Windows", status: "success" },
    { date: "14 Dec 2025", time: "8:03 AM", device: "Mobile / Android", status: "success" },
  ];

  return (
    <div className="min-h-screen bg-mesh transition-colors relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 left-20 w-64 h-64 bg-purple-500/15 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-10">

        {/* HEADER */}
        <div className="glass-card p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-fade-in-up">
          <div>
            <h2 className="text-2xl font-bold gradient-text flex items-center gap-3">
              <span className="text-2xl">{'\u{1F4CA}'}</span>
              Dashboard
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Welcome back, manage your account here
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-xl glass-subtle border border-indigo-500/20">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                {userName || "User"}
              </span>
            </div>
            <button
              onClick={onSignOut}
              className="px-5 py-2.5 rounded-xl font-semibold text-white
                         bg-gradient-to-r from-red-500 to-pink-500
                         hover:shadow-glow-pink transition-all duration-300
                         hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>{'\u{1F6AA}'}</span>
              Sign out
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard
            icon={'\u{1F511}'}
            title="Total Logins"
            value={stats.totalLogins}
            color="indigo"
            index={0}
          />
          <StatCard
            icon={'\u{1F551}'}
            title="Last Login"
            value={stats.lastLogin}
            color="purple"
            index={1}
          />
          <StatCard
            icon={'\u{1F4F1}'}
            title="Active Sessions"
            value={stats.activeSessions}
            color="green"
            index={2}
          />
        </div>

        {/* LOGIN HISTORY */}
        <div className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="text-xl">{'\u{1F4C5}'}</span>
              Login History
            </h3>
            <span className="px-3 py-1 text-xs font-semibold rounded-full
                           bg-gradient-to-r from-indigo-500/10 to-purple-500/10
                           text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              Last 30 days
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Date
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Time
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Device
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-indigo-500/5 transition-colors"
                  >
                    <td className="py-4 px-4 text-gray-900 dark:text-white font-medium">
                      {h.date}
                    </td>
                    <td className="py-4 px-4 text-gray-600 dark:text-gray-300">
                      {h.time}
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300">
                        <span>{h.device.includes('Mobile') ? '\u{1F4F1}' : '\u{1F4BB}'}</span>
                        {h.device}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                                     bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                        Success
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

/* STAT CARD */
function StatCard({ icon, title, value, color, index }) {
  const gradients = {
    indigo: "from-indigo-500 to-blue-500",
    purple: "from-purple-500 to-pink-500",
    green: "from-green-500 to-emerald-500",
  };

  return (
    <div
      className="group glass-card p-6 hover:shadow-glow transition-all duration-500
                 hover:-translate-y-2 relative overflow-hidden animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Gradient accent */}
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${gradients[color]}
                       opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            {title}
          </p>
          <h3 className="text-2xl font-bold gradient-text mt-2">
            {value}
          </h3>
        </div>
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradients[color]}
                        flex items-center justify-center text-xl text-white
                        group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
