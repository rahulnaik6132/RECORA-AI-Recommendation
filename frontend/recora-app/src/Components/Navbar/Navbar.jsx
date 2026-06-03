import React, { useState, useRef, useEffect } from "react";
import logo from "../../assets/logo.png";
import useDarkMode from "../../Hooks/useDarkMode";

export default function Navbar({ onNavigate, userName, userRole, onSignOut, active }) {
  const isLoggedIn = Boolean(userName);
  const isAdmin = userRole === "admin";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const [dark, setDark] = useDarkMode();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const NavButton = ({ label, view }) => {
    const isProtected = ["news", "sports", "entertainment"].includes(view);

    if (!isLoggedIn && isProtected) {
      return (
        <div className="relative group">
          <button
            type="button"
            className="px-4 py-2 text-gray-400 dark:text-gray-600 cursor-not-allowed font-medium"
          >
            {label}
          </button>

          <div
            className="
              absolute left-1/2 -translate-x-1/2 top-12
              opacity-0 scale-95 pointer-events-none
              group-hover:opacity-100 group-hover:scale-100
              transition-all duration-300
              glass px-4 py-2 rounded-xl
              text-xs font-medium
              whitespace-nowrap z-50
              text-gray-700 dark:text-gray-200
            "
          >
            Login to view
          </div>
        </div>
      );
    }

    return (
      <button
        onClick={() => onNavigate(view)}
        className={`relative px-4 py-2 font-medium transition-all duration-300 rounded-lg group ${
          active === view
            ? "text-indigo-600 dark:text-indigo-400"
            : "text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
        }`}
      >
        {label}
        <span
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 rounded-full ${
            active === view ? "w-6" : "w-0 group-hover:w-6"
          }`}
        />
      </button>
    );
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onNavigate("home")}
        >
          <div className="relative">
            <img
              src={logo}
              alt="logo"
              className="h-9 transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="font-bold text-xl gradient-text">
            Recora
          </span>
        </div>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-1">
          <NavButton label="Home" view="home" />
          <NavButton label="News" view="news" />
          <NavButton label="Sports" view="sports" />
          <NavButton label="Entertainment" view="entertainment" />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3 relative" ref={menuRef}>

          {/* DARK MODE TOGGLE */}
          <button
            onClick={() => setDark(!dark)}
            className="relative w-11 h-11 rounded-xl glass-subtle flex items-center justify-center
                       transition-all duration-300 hover:shadow-glow group overflow-hidden"
            title="Toggle theme"
          >
            <span className={`text-xl transition-all duration-500 ${dark ? 'rotate-0 scale-100' : 'rotate-90 scale-0 absolute'}`}>
              {'\u{1F319}'}
            </span>
            <span className={`text-xl transition-all duration-500 ${!dark ? 'rotate-0 scale-100' : '-rotate-90 scale-0 absolute'}`}>
              {'\u{2600}'}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          {!isLoggedIn ? (
            <>
              <button
                onClick={() => onNavigate("login")}
                className="px-4 py-2 font-medium text-gray-600 dark:text-gray-300
                           hover:text-indigo-600 dark:hover:text-indigo-400
                           transition-all duration-300"
              >
                Sign in
              </button>

              <button
                onClick={() => onNavigate("register")}
                className="relative px-5 py-2.5 rounded-xl font-semibold text-white overflow-hidden
                           bg-gradient-to-r from-indigo-600 to-purple-600
                           hover:shadow-glow-lg transition-all duration-300
                           hover:-translate-y-0.5 active:translate-y-0 group"
              >
                <span className="relative z-10">Register</span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </>
          ) : (
            <>
              <span className="hidden md:block text-sm font-medium px-3 py-1.5 rounded-lg
                             bg-gradient-to-r from-indigo-500/10 to-purple-500/10
                             text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                {userName || "User"}
              </span>

              {/* HAMBURGER */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex flex-col justify-center gap-1.5 p-2.5 rounded-xl glass-subtle
                           transition-all duration-300 hover:shadow-glow group"
              >
                <span className={`w-5 h-0.5 bg-gray-600 dark:bg-gray-300 rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`w-5 h-0.5 bg-gray-600 dark:bg-gray-300 rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-0' : ''}`} />
                <span className={`w-5 h-0.5 bg-gray-600 dark:bg-gray-300 rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </button>

              {/* DROPDOWN */}
              {menuOpen && (
                <div className="absolute right-0 top-14 w-52 glass rounded-2xl shadow-glass-lg
                                border border-white/10 dark:border-white/5 overflow-hidden
                                animate-fade-in-up">
                  <div className="p-2 space-y-1">
                    {isAdmin && (
                      <button
                        onClick={() => {
                          onNavigate("admin");
                          setMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 rounded-xl text-gray-700 dark:text-gray-200
                                   font-medium transition-all duration-200
                                   hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400
                                   flex items-center gap-3"
                      >
                        <span className="text-lg">{'\u{2699}'}</span>
                        Admin Panel
                      </button>
                    )}

                    {isAdmin && (
                      <div className="my-2 mx-3 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent" />
                    )}

                    <button
                      onClick={onSignOut}
                      className="w-full text-left px-4 py-3 rounded-xl text-red-500
                                 font-medium transition-all duration-200
                                 hover:bg-red-500/10 flex items-center gap-3"
                    >
                      <span className="text-lg">{'\u{1F6AA}'}</span>
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
