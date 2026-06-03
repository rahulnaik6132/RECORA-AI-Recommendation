import React, { useEffect, useState, useRef } from "react";

/* ================= API KEYS ================= */
const GNEWS_KEY = "4503a5e128d9d66096c9d654627d0ad0";
const CURRENTS_KEY = "Al8Vv3V8-81i7h6-V394r92kq_AMqR3vRwgO0M4MPOA7bIeJ";

/* ================= SPORTS CATEGORIES ================= */
const sportsCategories = [
  { key: "all", label: "All Sports", query: "sports india", icon: "\u{1F3C6}" },
  { key: "cricket", label: "Cricket", query: "cricket india IPL BCCI", icon: "\u{1F3CF}" },
  { key: "football", label: "Football", query: "football soccer india ISL", icon: "\u{26BD}" },
  { key: "hockey", label: "Hockey", query: "hockey india", icon: "\u{1F3D1}" },
  { key: "badminton", label: "Badminton", query: "badminton india PV Sindhu", icon: "\u{1F3F8}" },
  { key: "tennis", label: "Tennis", query: "tennis ATP WTA", icon: "\u{1F3BE}" },
  { key: "kabaddi", label: "Kabaddi", query: "kabaddi PKL india", icon: "\u{1F94B}" },
  { key: "wrestling", label: "Wrestling", query: "wrestling india", icon: "\u{1F93C}" },
  { key: "olympics", label: "Olympics", query: "olympics india sports", icon: "\u{1F3C5}" },
];

/* ================= ADMIN SETTINGS ================= */
const getAdminSettings = () => {
  try {
    return JSON.parse(localStorage.getItem("adminSettings")) || {};
  } catch {
    return {};
  }
};

export default function Sports() {
  const [activeCategory, setActiveCategory] = useState(sportsCategories[0]);
  const [articles, setArticles] = useState([]);
  const [breakingNews, setBreakingNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const adminSettings = getAdminSettings();

  /* ---------- FETCH BREAKING SPORTS NEWS FOR TICKER ---------- */
  useEffect(() => {
    const fetchBreaking = async () => {
      try {
        const res = await fetch(`https://gnews.io/api/v4/search?q=breaking+sports+news+india&lang=en&country=in&max=10&apikey=${GNEWS_KEY}`);
        if (res.ok) {
          const data = await res.json();
          setBreakingNews(data.articles || []);
        }
      } catch {
        // Fallback - use main articles for ticker
      }
    };
    fetchBreaking();
  }, []);

  /* ---------- FETCH SPORTS NEWS ---------- */
  useEffect(() => {
    setLoading(true);
    setApiError(false);
    const q = encodeURIComponent(activeCategory.query);

    const gnewsURL = `https://gnews.io/api/v4/search?q=${q}&lang=en&country=in&max=15&apikey=${GNEWS_KEY}`;
    const currentsURL = `https://api.currentsapi.services/v1/search?keywords=${q}&language=en&apiKey=${CURRENTS_KEY}`;

    fetch(gnewsURL)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((d) => { setArticles(d.articles || []); setLoading(false); })
      .catch(() => {
        fetch(currentsURL)
          .then((r) => r.json())
          .then((d) => { setArticles(d.news || []); setLoading(false); })
          .catch(() => { setApiError(true); setLoading(false); });
      });
  }, [activeCategory]);

  // Use breaking news or fallback to main articles for ticker
  const tickerNews = breakingNews.length > 0 ? breakingNews : articles;

  /* ---------- VOICE SEARCH ---------- */
  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window)) { alert("Voice search not supported"); return; }
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    setIsListening(true);
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setSearchText(text);
      setActiveCategory({ key: "search", label: "Search", query: text, icon: "\u{1F50D}" });
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  /* ---------- CHECK IF SPORTS IS DISABLED ---------- */
  if (adminSettings.enableSports === false) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="glass-card p-8 text-center">
          <span className="text-5xl mb-4 block">{"\u{1F6AB}"}</span>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Sports Disabled</h3>
          <p className="text-gray-500 dark:text-gray-400">Sports section has been disabled by the administrator.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mesh transition-colors relative overflow-hidden">
      {/* ============ BREAKING NEWS TICKER ============ */}
      {tickerNews.length > 0 && (
        <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white overflow-hidden sticky top-0 z-50 shadow-lg">
          <div className="flex items-center">
            {/* Breaking News Label */}
            <div className="flex-shrink-0 bg-white text-red-600 px-4 py-2.5 font-bold text-sm flex items-center gap-2 z-10">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
              </span>
              BREAKING
            </div>
            {/* Scrolling News */}
            <div className="flex-1 overflow-hidden py-2.5">
              <div className="animate-marquee whitespace-nowrap flex items-center">
                {tickerNews.map((news, idx) => (
                  <a
                    key={idx}
                    href={news.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center mx-8 hover:text-yellow-300 transition-colors"
                  >
                    <span className="text-yellow-400 mr-2">{"\u{26A1}"}</span>
                    <span className="text-sm font-medium">{news.title}</span>
                  </a>
                ))}
                {/* Duplicate for seamless loop */}
                {tickerNews.map((news, idx) => (
                  <a
                    key={`dup-${idx}`}
                    href={news.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center mx-8 hover:text-yellow-300 transition-colors"
                  >
                    <span className="text-yellow-400 mr-2">{"\u{26A1}"}</span>
                    <span className="text-sm font-medium">{news.title}</span>
                  </a>
                ))}
              </div>
            </div>
            {/* Live indicator */}
            <div className="flex-shrink-0 bg-black/20 px-4 py-2.5 text-xs font-bold flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              LIVE
            </div>
          </div>
        </div>
      )}

      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-green-500/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 right-20 w-64 h-64 bg-emerald-500/15 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* ============ HEADER ============ */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl glass-card mb-4">
            <span className="text-4xl">{"\u{1F3CF}"}</span>
            <h1 className="text-3xl sm:text-4xl font-bold gradient-text">Sports Arena</h1>
            <span className="text-4xl">{"\u{1F3C6}"}</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400">Real-time sports news from around the world</p>
        </div>

        {/* ============ SEARCH BAR ============ */}
        <div className="flex gap-3 max-w-2xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex-1 relative">
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && searchText.trim()) setActiveCategory({ key: "search", label: "Search", query: searchText, icon: "\u{1F50D}" }); }}
              placeholder="Search sports news..."
              className="w-full px-5 py-3.5 pl-12 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">{"\u{1F50D}"}</span>
          </div>
          <button
            onClick={startVoiceSearch}
            className={`px-5 py-3.5 rounded-xl font-medium transition-all flex items-center gap-2 ${isListening ? "bg-red-500 text-white animate-pulse" : "glass-card hover:shadow-glow"}`}
          >
            <span className="text-lg">{"\u{1F3A4}"}</span>
          </button>
        </div>

        {/* ============ CATEGORY TABS ============ */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {sportsCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all
                ${activeCategory.key === cat.key
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-glow"
                  : "glass-card hover:shadow-md text-gray-700 dark:text-gray-300"}`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* ============ LOADING STATE ============ */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin" />
              <p className="text-gray-500 dark:text-gray-400">Loading sports news...</p>
            </div>
          </div>
        )}

        {/* ============ API ERROR ============ */}
        {apiError && !loading && (
          <div className="flex items-center justify-center py-20">
            <div className="glass-card p-8 text-center max-w-md">
              <span className="text-5xl mb-4 block">{"\u{26A0}"}</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">API Limit Reached</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">Please try again later</p>
              <button
                onClick={() => setActiveCategory({ ...activeCategory })}
                className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-glow transition-all"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* ============ NO ARTICLES ============ */}
        {!loading && !apiError && articles.length === 0 && (
          <div className="flex items-center justify-center py-20">
            <div className="glass-card p-8 text-center">
              <span className="text-5xl mb-4 block">{"\u{1F50D}"}</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Articles Found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try a different category</p>
            </div>
          </div>
        )}

        {/* ============ FEATURED ARTICLE ============ */}
        {!loading && !apiError && featuredArticle && (
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <a href={featuredArticle.url} target="_blank" rel="noopener noreferrer" className="block group">
              <div className="glass-card overflow-hidden hover:shadow-glow-lg transition-all duration-500">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-96 overflow-hidden">
                    <img
                      src={featuredArticle.image || featuredArticle.urlToImage || "https://via.placeholder.com/800x600?text=Sports+News"}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-green-500 text-white">
                        {"\u{1F525}"} FEATURED
                      </span>
                    </div>
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                      <span>{activeCategory.icon}</span>
                      <span>{activeCategory.label}</span>
                      <span>|</span>
                      <span>{new Date(featuredArticle.publishedAt).toLocaleDateString()}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-green-500 transition-colors line-clamp-3">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
                      {featuredArticle.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {featuredArticle.source?.name || "Sports News"}
                      </span>
                      <span className="text-green-500 font-semibold group-hover:translate-x-2 transition-transform">
                        Read Full Story {"\u{2192}"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </div>
        )}

        {/* ============ NEWS GRID ============ */}
        {!loading && !apiError && otherArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherArticles.map((article, idx) => (
              <a
                key={idx}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-card overflow-hidden hover:shadow-glow transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${0.4 + idx * 0.05}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image || article.urlToImage || "https://via.placeholder.com/400x300?text=Sports"}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2 py-1 rounded-md text-xs font-medium bg-green-500/90 text-white">
                      {activeCategory.icon} {activeCategory.label}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-green-500 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {article.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>{article.source?.name || "Sports"}</span>
                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
