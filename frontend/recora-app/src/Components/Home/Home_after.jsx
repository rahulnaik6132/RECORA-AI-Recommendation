import React, { useEffect, useState } from "react";

// const NEWS_API_KEY = "4503a5e128d9d66096c9d654627d0ad0";
// const SPORTS_API_KEY = "Al8Vv3V8-81i7h6-V394r92kq_AMqR3vRwgO0M4MPOA7bIeJ";
// const SPORTS_API_KEY = "pub_74f6326bf7c44152afc6450aff642ab7";
// const GNEWS_KEY = "4503a5e128d9d66096c9d654627d0ad0";
// const CURRENTS_KEY = "Al8Vv3V8-81i7h6-V394r92kq_AMqR3vRwgO0M4MPOA7bIeJ";
const GNEWS_KEY = "4503a5e128d9d66096c9d654627d0ad0";
// const GNEWS_KEY = "";

/* ===== ENTERTAINMENT CATEGORIES (for display) ===== */
const CATEGORIES = [
  { key: "all", label: "All", icon: "\u{2728}" },
  { key: "song", label: "Song", icon: "\u{1F3B5}" },
  { key: "game", label: "Gaming", icon: "\u{1F3AE}" },
  { key: "shortform", label: "Short Form", icon: "\u{1F4F1}" },
  { key: "joke", label: "Joke / Meme", icon: "\u{1F602}" },
  { key: "dance", label: "Dance", icon: "\u{1F483}" },
  { key: "art", label: "Art / Creative", icon: "\u{1F3A8}" },
  { key: "vlog", label: "Vlog", icon: "\u{1F4F7}" },
  { key: "tutorial", label: "Tutorial", icon: "\u{1F4DA}" },
];

export default function Home_after({ userName, onNavigate }) {
  const [newsArticles, setNewsArticles] = useState([]);
  const [sportsArticles, setSportsArticles] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);
  const [loadingSports, setLoadingSports] = useState(true);
  const [notifCount] = useState(3);

  /* ===== TIME GREETING ===== */
  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: "Good Morning", icon: "\u{2600}\u{FE0F}" };
    if (hour < 17) return { text: "Good Afternoon", icon: "\u{1F324}\u{FE0F}" };
    if (hour < 21) return { text: "Good Evening", icon: "\u{1F319}" };
    return { text: "Good Night", icon: "\u{1F30C}" };
  };

  /* ===== DATE + WEEKDAY ===== */
  const getDateText = () => {
    return new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  /* ===== ACTIVITY GREETING ===== */
  const getActivityGreeting = () => {
    const lastVisit = localStorage.getItem("lastVisit");
    const now = Date.now();
    localStorage.setItem("lastVisit", now);

    if (!lastVisit) return "Thanks for joining us today";

    const diffHours = (now - lastVisit) / (1000 * 60 * 60);

    if (diffHours > 48) return "Welcome back after a while";
    if (diffHours > 12) return "Nice to see you again";
    return "Glad you're back so soon";
  };

  /* ===== GET RECENT POSTS (within 2 hours) ===== */
  const getRecentPosts = () => {
    const storedPosts = JSON.parse(localStorage.getItem("userPosts") || "[]");
    const twoHoursAgo = Date.now() - 2 * 60 * 60 * 1000; // 2 hours in milliseconds

    const recent = storedPosts.filter((post) => {
      const postTime = new Date(post.createdAt).getTime();
      return postTime >= twoHoursAgo;
    });

    return recent.slice(0, 6); // Show max 6 recent posts
  };

  /* ===== FETCH DATA ===== */
  useEffect(() => {
    // Fetch trending news
    const newsUrl = `https://gnews.io/api/v4/top-headlines?country=in&lang=en&max=3&apikey=${GNEWS_KEY}`;
    fetch(newsUrl)
      .then((res) => res.json())
      .then((data) => {
        setNewsArticles(data.articles || []);
        setLoadingNews(false);
      })
      .catch(() => setLoadingNews(false));

    // Fetch sports news
    const sportsUrl = `https://gnews.io/api/v4/top-headlines?country=in&topic=sports&lang=en&max=3&apikey=${GNEWS_KEY}`;
    fetch(sportsUrl)
      .then((res) => res.json())
      .then((data) => {
        setSportsArticles(data.articles || []);
        setLoadingSports(false);
      })
      .catch(() => setLoadingSports(false));

    // Get recent posts
    setRecentPosts(getRecentPosts());

    // Set up interval to refresh recent posts every minute
    const interval = setInterval(() => {
      setRecentPosts(getRecentPosts());
    }, 60000); // Check every minute

    // Listen for storage changes (real-time updates)
    const handleStorageChange = () => {
      setRecentPosts(getRecentPosts());
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const greeting = getTimeGreeting();

  /* ===== FORMAT TIME AGO ===== */
  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 2) return `${hours}h ${minutes % 60}m ago`;
    return `${hours}h ago`;
  };

  return (
    <div className="min-h-screen bg-mesh transition-colors relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 left-20 w-64 h-64 bg-purple-500/15 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        {/* ===== SMART GREETING BAR ===== */}
        <div className="flex items-center justify-between mb-8 animate-fade-in-up">
          <div className="glass-subtle px-6 py-4 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{greeting.icon}</span>
              <div>
                <p className="text-lg font-semibold text-gray-800 dark:text-white">
                  {greeting.text}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {getDateText()} &bull; {getActivityGreeting()}
                </p>
              </div>
            </div>
          </div>

          {/* NOTIFICATION */}
          {/* <button className="relative p-4 glass-subtle rounded-2xl hover:shadow-glow transition-all duration-300 group">
            <span className="text-2xl group-hover:scale-110 transition-transform inline-block">{'\u{1F514}'}</span>
            {notifCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] flex items-center justify-center
                             bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold
                             rounded-full shadow-glow-pink animate-pulse">
                {notifCount}
              </span>
            )}
          </button> */}
        </div>

        {/* ===== WELCOME AREA ===== */}
        <div
          className="mb-12 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Welcome back,{" "}
            <span className="gradient-text">{userName || "User"}</span>
          </h1>

          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Catch up with the latest updates curated just for you.
          </p>
        </div>

        {/* QUICK ACCESS */}
        <div
          className="mb-12 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <QuickCard
              icon={"\u{1F4F0}"}
              title="News"
              desc="Latest global & India news"
              color="blue"
              onClick={() => onNavigate("news")}
            />
            <QuickCard
              icon={"\u{1F3CF}"}
              title="Sports"
              desc="Live scores & highlights"
              color="green"
              onClick={() => onNavigate("sports")}
            />
            <QuickCard
              icon={"\u{1F3AC}"}
              title="Entertainment"
              desc="Trending movies & shows"
              color="purple"
              onClick={() => onNavigate("entertainment")}
            />
          </div>
        </div>

        {/* ===== RECENT POSTS (within 2 hours) ===== */}
        {recentPosts.length > 0 && (
          <div
            className="mb-12 animate-fade-in-up"
            style={{ animationDelay: "0.25s" }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <span className="text-2xl">{"\u{1F525}"}</span>
                Recent Posts
                <span
                  className="px-3 py-1 text-xs font-semibold rounded-full
                               bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20"
                >
                  Last 2 hours
                </span>
              </h3>
              <button
                onClick={() => onNavigate("entertainment")}
                className="group flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold
                           hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
              >
                View all
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post, i) => (
                <RecentPostCard
                  key={post.id}
                  post={post}
                  index={i}
                  formatTimeAgo={formatTimeAgo}
                  onClick={() => onNavigate("entertainment")}
                />
              ))}
            </div>
          </div>
        )}

        {/* ===== TRENDING NEWS ===== */}
        <div
          className="mb-12 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="text-2xl">{"\u{1F4F0}"}</span>
              Trending News
            </h3>
            <button
              onClick={() => onNavigate("news")}
              className="group flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold
                         hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              View all
              <span className="group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </button>
          </div>

          {loadingNews ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card p-6">
                  <div className="skeleton h-40 w-full mb-4" />
                  <div className="skeleton h-4 w-3/4 mb-2" />
                  <div className="skeleton h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : newsArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {newsArticles.map((n, i) => (
                <NewsCard key={i} article={n} index={i} color="indigo" />
              ))}
            </div>
          ) : (
            <div className="glass-card p-8 text-center">
              <span className="text-4xl block mb-3">{"\u{1F4F0}"}</span>
              <p className="text-gray-500 dark:text-gray-400">
                No trending news available
              </p>
            </div>
          )}
        </div>

        {/* ===== TRENDING SPORTS ===== */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="text-2xl">{"\u{1F3CF}"}</span>
              Trending Sports
            </h3>
            <button
              onClick={() => onNavigate("sports")}
              className="group flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold
                         hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              View all
              <span className="group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </button>
          </div>

          {loadingSports ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card p-6">
                  <div className="skeleton h-40 w-full mb-4" />
                  <div className="skeleton h-4 w-3/4 mb-2" />
                  <div className="skeleton h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : sportsArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sportsArticles.map((n, i) => (
                <NewsCard key={i} article={n} index={i} color="green" />
              ))}
            </div>
          ) : (
            <div className="glass-card p-8 text-center">
              <span className="text-4xl block mb-3">{"\u{1F3CF}"}</span>
              <p className="text-gray-500 dark:text-gray-400">
                No trending sports available
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===== QUICK ACCESS CARD ===== */
function QuickCard({ icon, title, desc, color, onClick }) {
  const gradients = {
    blue: "from-blue-500 to-cyan-500",
    green: "from-green-500 to-emerald-500",
    purple: "from-purple-500 to-pink-500",
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer glass-card p-6 hover:shadow-glow-lg transition-all duration-500
                 hover:-translate-y-2 relative overflow-hidden"
    >
      {/* Gradient accent */}
      <div
        className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${gradients[color]}
                       opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      <div className="flex items-start gap-4">
        <div
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradients[color]}
                        flex items-center justify-center text-2xl text-white
                        group-hover:scale-110 group-hover:rotate-3 transition-all duration-300
                        shadow-lg`}
        >
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {desc}
          </p>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
        <svg
          className="w-6 h-6 text-indigo-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      </div>
    </div>
  );
}

/* ===== NEWS CARD ===== */
function NewsCard({ article, index, color = "indigo" }) {
  const colorClasses = {
    indigo: {
      gradient: "from-indigo-500 via-purple-500 to-pink-500",
      text: "text-indigo-600 dark:text-indigo-400",
      hover: "hover:text-purple-600 dark:hover:text-purple-400",
    },
    green: {
      gradient: "from-green-500 via-emerald-500 to-teal-500",
      text: "text-green-600 dark:text-green-400",
      hover: "hover:text-emerald-600 dark:hover:text-emerald-400",
    },
  };

  const colors = colorClasses[color] || colorClasses.indigo;

  return (
    <div
      className="group glass-card overflow-hidden hover:shadow-glow-lg transition-all duration-500
                 hover:-translate-y-2"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Gradient top border */}
      <div
        className={`h-1 bg-gradient-to-r ${colors.gradient}
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      {article.image && (
        <div className="relative h-44 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      )}

      <div className="p-5">
        <h4
          className={`font-semibold text-gray-900 dark:text-white line-clamp-2
                       group-hover:${colors.text} transition-colors`}
        >
          {article.title}
        </h4>

        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 mt-4 text-sm font-semibold
                     ${colors.text} ${colors.hover} transition-colors group/link`}
        >
          Read more
          <span className="group-hover/link:translate-x-1 transition-transform">
            &rarr;
          </span>
        </a>
      </div>
    </div>
  );
}

/* ===== RECENT POST CARD ===== */
function RecentPostCard({ post, index, formatTimeAgo, onClick }) {
  const categoryInfo =
    CATEGORIES.find((c) => c.key === post.category) || CATEGORIES[0];

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer glass-card overflow-hidden hover:shadow-glow-lg transition-all duration-500
                 hover:-translate-y-2"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Gradient top border */}
      <div
        className="h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Media Preview */}
      <div className="relative h-40 overflow-hidden">
        {post.mediaType === "image" ? (
          <img
            src={post.mediaUrl}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="relative w-full h-full bg-gray-900">
            <video src={post.mediaUrl} className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="text-2xl text-white ml-1">{"\u{25B6}"}</span>
              </div>
            </div>
          </div>
        )}

        {/* Category Badge */}
        <div
          className="absolute top-3 left-3 px-3 py-1 rounded-full glass text-xs font-bold
                        flex items-center gap-1.5 text-white"
        >
          {categoryInfo.icon} {categoryInfo.label}
        </div>

        {/* Time Badge */}
        <div
          className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 text-xs font-bold text-white
                        flex items-center gap-1.5"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          {formatTimeAgo(post.createdAt)}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h4 className="font-bold text-white line-clamp-2 text-sm drop-shadow-lg">
            {post.title}
          </h4>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500
                          flex items-center justify-center text-white text-xs font-bold"
          >
            {post.authorInitial || (post.author || "U")[0].toUpperCase()}
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {post.author || "Anonymous"}
          </span>
        </div>

        <div className="flex items-center gap-1 text-red-500">
          <span>{"\u{2764}"}</span>
          <span className="text-sm font-semibold">{post.likes || 0}</span>
        </div>
      </div>
    </div>
  );
}
