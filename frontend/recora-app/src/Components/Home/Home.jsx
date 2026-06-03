import React, { useState } from "react";

export default function Home({ onNavigate }) {
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <div className="min-h-screen bg-mesh transition-colors relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      {/* HERO SECTION */}
      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-subtle mb-6
                          border border-indigo-500/20">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Live & Trending
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
            News, Sports & Entertainment{" "}
            <br className="hidden md:block" />
            <span className="gradient-text">
              for creators and fans
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
            Recora is a social platform where creators share content and users
            explore trending news, sports highlights, and entertainment stories
            all in one place.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setShowLoginModal(true)}
              className="group relative px-8 py-4 rounded-2xl font-semibold text-white overflow-hidden
                         bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_100%]
                         hover:bg-right transition-all duration-500
                         hover:shadow-glow-lg hover:-translate-y-1 active:translate-y-0"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>

            <button
              onClick={() => setShowLoginModal(true)}
              className="px-6 py-4 font-semibold text-indigo-600 dark:text-indigo-400
                         hover:text-purple-600 dark:hover:text-purple-400
                         transition-all duration-300 flex items-center gap-2 group"
            >
              Sign In
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex items-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">10K+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Active Users</div>
            </div>
            <div className="w-px h-10 bg-gray-200 dark:bg-gray-700" />
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">50K+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Articles</div>
            </div>
            <div className="w-px h-10 bg-gray-200 dark:bg-gray-700" />
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">99%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Uptime</div>
            </div>
          </div>
        </div>

        {/* RIGHT PREVIEW */}
        <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="glass-card p-8 hover:shadow-glow-lg transition-all duration-500">

            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <span className="text-2xl">{'\u{1F525}'}</span>
                Trending Today
              </h3>
              <span className="px-3 py-1 text-xs font-semibold rounded-full
                               bg-gradient-to-r from-orange-500 to-red-500 text-white">
                LIVE
              </span>
            </div>

            <div className="space-y-4">
              <PostCard
                tag="NEWS"
                text="Breaking: Global markets react to latest tech innovations."
                color="blue"
              />
              <PostCard
                tag="SPORTS"
                text="Match Highlights: Last-minute goal seals dramatic victory."
                color="green"
              />
              <PostCard
                tag="ENTERTAINMENT"
                text="New movie release sets record opening weekend."
                color="pink"
              />
            </div>
          </div>

          {/* Floating decoration */}
          <div className="absolute -z-10 -top-8 -right-8 w-40 h-40 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-3xl blur-2xl animate-float" />
          <div className="absolute -z-10 -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-3xl blur-2xl animate-float-delayed" />
        </div>
      </div>

      {/* Features Section */}
      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Why Choose <span className="gradient-text">Recora</span>?
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Experience the next generation of content consumption with our cutting-edge features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={'\u{26A1}'}
            title="Real-time Updates"
            description="Get instant notifications for breaking news and live events."
          />
          <FeatureCard
            icon={'\u{1F6E1}'}
            title="Content Filtering"
            description="AI-powered content moderation for a safe browsing experience."
          />
          <FeatureCard
            icon={'\u{1F3A8}'}
            title="Personalized Feed"
            description="Curated content based on your interests and preferences."
          />
        </div>
      </div>

      {/* Login Selection Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4
                        bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md animate-scale-in">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 blur-3xl" />

            {/* Modal Card */}
            <div className="relative glass-card p-8">
              {/* Close button */}
              <button
                onClick={() => setShowLoginModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full glass-subtle
                           flex items-center justify-center text-gray-500 hover:text-gray-700
                           dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                {'\u{2715}'}
              </button>

              {/* Icon */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl
                              bg-gradient-to-br from-indigo-500 to-purple-600
                              flex items-center justify-center text-4xl
                              shadow-glow">
                {'\u{1F44B}'}
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-2">
                Welcome to Recora
              </h2>
              <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
                Choose how you want to continue
              </p>

              {/* Login Options */}
              <div className="space-y-4">
                {/* User Login */}
                <button
                  onClick={() => {
                    setShowLoginModal(false);
                    onNavigate("login-user");
                  }}
                  className="w-full p-4 rounded-2xl glass-subtle border border-indigo-500/20
                             hover:border-indigo-500/50 hover:bg-indigo-500/10
                             transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600
                                    flex items-center justify-center text-2xl text-white
                                    group-hover:scale-110 transition-transform">
                      {'\u{1F464}'}
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        User Login
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Sign in or create a new account
                      </p>
                    </div>
                    <span className="ml-auto text-gray-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all">
                      &rarr;
                    </span>
                  </div>
                </button>

                {/* Admin Login */}
                <button
                  onClick={() => {
                    setShowLoginModal(false);
                    onNavigate("login-admin");
                  }}
                  className="w-full p-4 rounded-2xl glass-subtle border border-red-500/20
                             hover:border-red-500/50 hover:bg-red-500/10
                             transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-orange-600
                                    flex items-center justify-center text-2xl text-white
                                    group-hover:scale-110 transition-transform">
                      {'\u{1F6E1}'}
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                        Admin Login
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Access administrator portal
                      </p>
                    </div>
                    <span className="ml-auto text-gray-400 group-hover:text-red-500 group-hover:translate-x-1 transition-all">
                      &rarr;
                    </span>
                  </div>
                </button>
              </div>

              {/* Register link */}
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  New to Recora?{" "}
                  <button
                    onClick={() => {
                      setShowLoginModal(false);
                      onNavigate("register");
                    }}
                    className="font-semibold text-indigo-600 dark:text-indigo-400
                               hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                  >
                    Create an account
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* Post Card Component */
function PostCard({ tag, text, color }) {
  const tagColors = {
    blue: "from-blue-500 to-cyan-500",
    green: "from-green-500 to-emerald-500",
    pink: "from-pink-500 to-rose-500",
  };

  return (
    <div className="group p-4 rounded-2xl glass-subtle border border-transparent
                    hover:border-indigo-500/20 transition-all duration-300
                    hover:-translate-y-1 hover:shadow-lg cursor-pointer">
      <div className="flex items-start gap-3">
        <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full text-white
                         bg-gradient-to-r ${tagColors[color]}`}>
          {tag}
        </span>
        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
          {text}
        </p>
      </div>
    </div>
  );
}

/* Feature Card Component */
function FeatureCard({ icon, title, description }) {
  return (
    <div className="group glass-card p-6 text-center hover:shadow-glow transition-all duration-500
                    hover:-translate-y-2">
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl glass-subtle flex items-center justify-center
                      text-3xl group-hover:scale-110 transition-transform duration-300
                      group-hover:shadow-glow">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}
