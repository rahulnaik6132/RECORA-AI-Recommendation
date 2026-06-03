import React, { useEffect, useState, useRef } from "react";
import useDarkMode from "./Hooks/useDarkMode";

/* Components */
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Home_after from "./Components/Home/Home_after";
import News from "./Components/News/News";
import Sports from "./Components/Sports/Sports";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Forgot from "./Components/Forgot/Forgot";
import AuthPrompt from "./Components/AuthPrompt/AuthPrompt";
import Admin from "./Components/Admin/Admin";
import Entertainment from "./Components/Entertainment/Entertainment";

/* Constants */
const AUTH_PAGES = ["login", "register", "forgot"];
const PROTECTED_VIEWS = ["news", "sports", "entertainment"];

export default function App() {
  useDarkMode();

  const [view, setView] = useState("home");
  const [userEmail, setUserEmail] = useState(null);
  const [userName, setUserName] = useState(null);
  const [userRole, setUserRole] = useState(null); // "admin" or "user"
  const [isBlocked, setIsBlocked] = useState(false);

  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [forceAuth, setForceAuth] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [loginType, setLoginType] = useState("user"); // "user" or "admin"

  const softTimerRef = useRef(null);
  const hardTimerRef = useRef(null);

  /* ================= LOAD USER ================= */
  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    const name = localStorage.getItem("username");
    const role = localStorage.getItem("userRole");
    const blocked = localStorage.getItem("isBlocked");

    if (email) {
      setUserEmail(email);
      setUserName(name || email.split("@")[0]);
      setUserRole(role || "user");
      setIsBlocked(blocked === "true");
    }

    setIsReady(true);
  }, []);

  /* ================= AUTH TIMERS ================= */
  useEffect(() => {
    clearTimeout(softTimerRef.current);
    clearTimeout(hardTimerRef.current);

    if (!userEmail && !AUTH_PAGES.includes(view)) {
      // 🔔 Soft reminder after 10s
      softTimerRef.current = setTimeout(() => {
        setShowAuthPrompt(true);
      }, 10000);

      // 🔒 Mandatory login after 25s total
      hardTimerRef.current = setTimeout(() => {
        setForceAuth(true);
        setShowAuthPrompt(true);
      }, 25000);
    }

    return () => {
      clearTimeout(softTimerRef.current);
      clearTimeout(hardTimerRef.current);
    };
  }, [view, userEmail]);

  /* ================= NAVIGATION ================= */
  const navigate = (nextView) => {
    // Check if trying to access admin without admin role
    if (nextView === "admin" && userRole !== "admin") {
      alert("Access denied. Admin privileges required.");
      return;
    }
    if (!userEmail && PROTECTED_VIEWS.includes(nextView)) {
      setShowAuthPrompt(true);
      return;
    }
    // Handle login type selection
    if (nextView === "login-admin") {
      setLoginType("admin");
      setView("login");
      return;
    }
    if (nextView === "login-user" || nextView === "login") {
      setLoginType("user");
      setView("login");
      return;
    }
    setView(nextView);
  };

  /* ================= AUTH HANDLERS ================= */
  const apiLogin = ({ email, username, role, isBlocked: blocked }) => {
    const name = username || email.split("@")[0];
    const userRoleValue = role || "user";
    const blockedStatus = blocked || false;

    localStorage.setItem("userEmail", email);
    localStorage.setItem("username", name);
    localStorage.setItem("userRole", userRoleValue);
    localStorage.setItem("isBlocked", JSON.stringify(blockedStatus));

    setUserEmail(email);
    setUserName(name);
    setUserRole(userRoleValue);
    setIsBlocked(blockedStatus);
    setShowAuthPrompt(false);
    setForceAuth(false);

    // Redirect admin to admin panel, users to home
    if (userRoleValue === "admin") {
      setView("admin");
    } else {
      setView("home");
    }
  };

  const apiRegister = ({ email, username }) => {
    const name = username || email.split("@")[0];

    localStorage.setItem("userEmail", email);
    localStorage.setItem("username", name);
    localStorage.setItem("userRole", "user");

    setUserEmail(email);
    setUserName(name);
    setUserRole("user");
    setShowAuthPrompt(false);
    setForceAuth(false);
    setView("home");
  };

  const apiForgot = ({ email }) => {
    alert(`Password reset link sent to ${email}`);
    setView("login");
  };

  const signOut = () => {
    localStorage.clear();
    setUserEmail(null);
    setUserName(null);
    setUserRole(null);
    setForceAuth(false);
    setView("home");
  };

  /* ================= LOADING ================= */
  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  /* ================= RENDER ================= */
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">

      <Navbar
        onNavigate={navigate}
        userName={userName}
        userRole={userRole}
        onSignOut={signOut}
        active={view}
      />

      {view === "home" &&
        (userEmail ? (
          <Home_after userName={userName} onNavigate={navigate} />
        ) : (
          <Home onNavigate={navigate} />
        ))}

      {view === "admin" && userRole === "admin" && <Admin />}
      {view === "news" && userEmail && <News />}
      {view === "sports" && userEmail && <Sports />}
      {view === "entertainment" && userEmail && <Entertainment userName={userName} userRole={userRole} isBlocked={isBlocked} />}

      {view === "login" && <Login onSubmit={apiLogin} onSwitch={navigate} initialLoginType={loginType} />}
      {view === "register" && (
        <Register onSubmit={apiRegister} onSwitch={navigate} />
      )}
      {view === "forgot" && <Forgot onSubmit={apiForgot} onSwitch={navigate} />}

      {showAuthPrompt && !userEmail && !AUTH_PAGES.includes(view) && (
        <AuthPrompt
          force={forceAuth}
          onClose={() => {
            if (!forceAuth) setShowAuthPrompt(false);
          }}
          onLogin={() => setView("login")}
          onRegister={() => setView("register")}
        />
      )}
    </div>
  );
}
