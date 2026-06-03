import React, { useState, useEffect } from "react";

/* ================= FIXED ADMIN CREDENTIALS ================= */
const ADMIN_CREDENTIALS = {
  email: "rahulrnaik06@gmail.com",
  password: "rahul00016",
  name: "Rahul R Naik",
};

export default function Login({ onSubmit, onSwitch, initialLoginType = "user" }) {
  const [loginType, setLoginType] = useState(initialLoginType); // "user" or "admin"
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Sync loginType when initialLoginType changes (from Home page navigation)
  useEffect(() => {
    setLoginType(initialLoginType);
  }, [initialLoginType]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Admin login - fixed credentials (no backend needed)
    if (loginType === "admin") {
      if (
        identifier === ADMIN_CREDENTIALS.email &&
        password === ADMIN_CREDENTIALS.password
      ) {
        localStorage.setItem("userRole", "admin");
        onSubmit({
          email: ADMIN_CREDENTIALS.email,
          username: ADMIN_CREDENTIALS.name,
          role: "admin",
        });
      } else {
        setError("Invalid admin credentials");
      }
      setLoading(false);
      return;
    }

    // User login - connect to backend MongoDB
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.message === "User does not exist") {
          setError("User does not exist. Please register.");
          setTimeout(() => onSwitch("register"), 1500);
        } else {
          setError(data.message || "Invalid credentials");
        }
        setLoading(false);
        return;
      }

      // Login successful - user authenticated from MongoDB
      localStorage.setItem("token", data.token);
      localStorage.setItem("userRole", "user");

      onSubmit({
        email: data.email,
        username: data.name,
        role: "user",
        isBlocked: data.isBlocked || false,
      });
      setLoading(false);
    } catch (err) {
      setError("Cannot connect to server. Please make sure the backend is running.");
      setLoading(false);
    }
  };

  // Clear fields when switching login type
  const switchLoginType = (type) => {
    setLoginType(type);
    setIdentifier("");
    setPassword("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in-up">
        {/* Card */}
        <div className="glass-card p-8">
          {/* Login Type Tabs */}
          <div className="flex mb-6 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
            <button
              type="button"
              onClick={() => switchLoginType("user")}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2
                ${loginType === "user"
                  ? "bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-md"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
            >
              <span>{"\u{1F464}"}</span>
              User Login
            </button>
            <button
              type="button"
              onClick={() => switchLoginType("admin")}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2
                ${loginType === "admin"
                  ? "bg-white dark:bg-gray-700 text-red-600 dark:text-red-400 shadow-md"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
            >
              <span>{"\u{1F6E1}"}</span>
              Admin Login
            </button>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center text-3xl shadow-glow
                            ${loginType === "admin"
                              ? "bg-gradient-to-br from-red-500 to-orange-600"
                              : "bg-gradient-to-br from-indigo-500 to-purple-600"
                            }`}>
              {loginType === "admin" ? "\u{1F6E1}" : "\u{1F512}"}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {loginType === "admin" ? "Admin Portal" : "Welcome Back"}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              {loginType === "admin"
                ? "Sign in with admin credentials"
                : "Sign in to your account"}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20
                            text-red-600 dark:text-red-400 text-sm flex items-center gap-3
                            animate-fade-in">
              <span className="text-lg">{"\u{26A0}"}</span>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {loginType === "admin" ? "Admin Email" : "Username or Email"}
              </label>
              <div className="relative">
                <input
                  type={loginType === "admin" ? "email" : "text"}
                  placeholder={loginType === "admin" ? "Enter admin email" : "Enter your username or email"}
                  className="input-futuristic pl-12"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {loginType === "admin" ? "\u{1F6E1}" : "\u{1F464}"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="input-futuristic pl-12 pr-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {"\u{1F511}"}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400
                             hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  {showPassword ? "\u{1F441}" : "\u{1F441}\u{200D}\u{1F5E8}"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-semibold text-white
                         transition-all duration-300
                         hover:-translate-y-0.5 active:translate-y-0
                         disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
                         flex items-center justify-center gap-2
                         ${loginType === "admin"
                           ? "bg-gradient-to-r from-red-600 to-orange-600 hover:shadow-glow-red"
                           : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-glow-lg"
                         }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  {loginType === "admin" ? "Access Admin Panel" : "Sign In"}
                  <span>&rarr;</span>
                </>
              )}
            </button>
          </form>

          {/* Links - Only for user login */}
          {loginType === "user" && (
            <div className="mt-6 text-center space-y-3">
              <button
                onClick={() => onSwitch("forgot")}
                className="text-sm text-indigo-600 dark:text-indigo-400
                           hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Forgot password?
              </button>

              <div className="text-sm text-gray-500 dark:text-gray-400">
                Don't have an account?{" "}
                <button
                  onClick={() => onSwitch("register")}
                  className="font-semibold text-indigo-600 dark:text-indigo-400
                             hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  Register
                </button>
              </div>
            </div>
          )}

          {/* Admin Info */}
          {loginType === "admin" && (
            <div className="mt-6 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
              <div className="flex items-start gap-3">
                <span className="text-xl">{"\u{1F4A1}"}</span>
                <div className="text-sm">
                  <p className="font-semibold text-orange-600 dark:text-orange-400 mb-1">
                    Admin Access Only
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    This portal is restricted to authorized administrators only.
                    Unauthorized access attempts will be logged.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom decoration */}
        <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-1 blur-sm
                        ${loginType === "admin"
                          ? "bg-gradient-to-r from-transparent via-red-500/50 to-transparent"
                          : "bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
                        }`} />
      </div>
    </div>
  );
}
