import React, { useState } from "react";

export default function Forgot({ onSubmit, onSwitch }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSent(true);
    setLoading(false);
    onSubmit({ email });
  };

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/3 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in-up">
        {/* Card */}
        <div className="glass-card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600
                            flex items-center justify-center text-3xl shadow-glow-cyan">
              {sent ? '\u{2705}' : '\u{1F510}'}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {sent ? "Check Your Email" : "Reset Password"}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              {sent
                ? "We've sent a reset link to your email"
                : "Enter your email to reset your password"}
            </p>
          </div>

          {sent ? (
            /* Success State */
            <div className="text-center space-y-6">
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20
                              text-green-600 dark:text-green-400 text-sm">
                A password reset link has been sent to <strong>{email}</strong>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Didn't receive the email?{" "}
                <button
                  onClick={() => setSent(false)}
                  className="font-semibold text-cyan-600 dark:text-cyan-400
                             hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Try again
                </button>
              </p>

              <button
                onClick={() => onSwitch("login")}
                className="w-full py-4 rounded-xl font-semibold text-white
                           bg-gradient-to-r from-cyan-600 to-blue-600
                           hover:shadow-glow-cyan transition-all duration-300
                           hover:-translate-y-0.5 active:translate-y-0
                           flex items-center justify-center gap-2"
              >
                Back to Sign In
                <span>&rarr;</span>
              </button>
            </div>
          ) : (
            /* Form State */
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="input-futuristic pl-12"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    {'\u{2709}'}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl font-semibold text-white
                           bg-gradient-to-r from-cyan-600 to-blue-600
                           hover:shadow-glow-cyan transition-all duration-300
                           hover:-translate-y-0.5 active:translate-y-0
                           disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
                           flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <span>{'\u{1F4E7}'}</span>
                  </>
                )}
              </button>

              <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                Remember your password?{" "}
                <button
                  type="button"
                  onClick={() => onSwitch("login")}
                  className="font-semibold text-cyan-600 dark:text-cyan-400
                             hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Sign In
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Bottom decoration */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent blur-sm" />
      </div>
    </div>
  );
}
