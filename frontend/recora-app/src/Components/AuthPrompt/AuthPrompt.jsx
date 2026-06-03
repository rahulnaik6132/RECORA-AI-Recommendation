export default function AuthPrompt({ onClose, onLogin, onRegister, force }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4
                    bg-black/60 backdrop-blur-sm animate-fade-in">

      <div className="relative w-full max-w-md animate-scale-in">
        {/* Glow effect behind the card */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 blur-3xl" />

        {/* Card */}
        <div className="relative glass-card p-8 text-center">

          {/* Icon */}
          <div className="w-20 h-20 mx-auto mb-6 rounded-3xl
                          bg-gradient-to-br from-indigo-500 to-purple-600
                          flex items-center justify-center text-4xl
                          shadow-glow animate-bounce-soft">
            {force ? '\u{1F512}' : '\u{1F44B}'}
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            {force ? "Login Required" : "Sign in to continue"}
          </h2>

          {/* Description */}
          <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm mx-auto">
            {force
              ? "You must sign in to continue using Recora."
              : "You've been exploring Recora. Sign in for full access to all features."}
          </p>

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={onLogin}
              className="w-full py-4 rounded-xl font-semibold text-white
                         bg-gradient-to-r from-indigo-600 to-purple-600
                         hover:shadow-glow-lg transition-all duration-300
                         hover:-translate-y-0.5 active:translate-y-0
                         flex items-center justify-center gap-2"
            >
              Sign In
              <span>&rarr;</span>
            </button>

            <button
              onClick={onRegister}
              className="w-full py-4 rounded-xl font-semibold
                         glass-subtle border border-indigo-500/30
                         text-indigo-600 dark:text-indigo-400
                         hover:bg-indigo-500/10 hover:border-indigo-500/50
                         transition-all duration-300
                         flex items-center justify-center gap-2"
            >
              Create Account
              <span>{'\u{1F680}'}</span>
            </button>

            {!force && (
              <button
                onClick={onClose}
                className="w-full py-3 text-sm font-medium
                           text-gray-500 dark:text-gray-400
                           hover:text-gray-700 dark:hover:text-gray-200
                           transition-colors"
              >
                Maybe later
              </button>
            )}
          </div>

          {/* Features hint */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
              Unlock all features
            </p>
            <div className="flex justify-center gap-6 text-2xl">
              <span title="News">{'\u{1F4F0}'}</span>
              <span title="Sports">{'\u{1F3CF}'}</span>
              <span title="Entertainment">{'\u{1F3AC}'}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
