import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  // ✅ Fetch user safely
  const fetchUser = async () => {
    try {
      const res = await API.get("/user/me");
      setUser(res.data);
    } catch (err) {
      console.log(err);

      // 🔥 Invalid token → logout
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
      navigate("/login");
    }
  };

  useEffect(() => {
    const checkAuth = () => {
      const t = localStorage.getItem("token");

      if (t) {
        setToken(t);
        fetchUser();
      } else {
        setToken(null);
        setUser(null);
      }
    };

    // ✅ Run on load / route change
    checkAuth();

    // 🔥 Sync between tabs
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
    };
  }, [location]);

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    navigate("/");
  };

  // 🔥 Active link style
  const linkStyle = (path) =>
    `px-3 py-1 rounded transition ${
      location.pathname === path
        ? "bg-gray-700 text-white"
        : "text-gray-300 hover:text-white"
    }`;

  return (
    <div className="bg-gray-900 border-b border-gray-800 px-6 py-3 flex justify-between items-center text-white">

      {/* LEFT (Logo) */}
      <h1
        onClick={() => navigate("/")}
        className="text-lg font-semibold tracking-wide cursor-pointer"
      >
        ⛳ Golf Charity
      </h1>

      {/* RIGHT */}
      <div className="flex items-center space-x-3">

        {token ? (
          <>
            <span className="text-gray-400 text-sm">
              Hi, {user?.name || "User"}
            </span>

            <Link to="/dashboard" className={linkStyle("/dashboard")}>
              Dashboard
            </Link>

            <Link to="/winners" className={linkStyle("/winners")}>
              Winners
            </Link>

            {user?.role === "admin" && (
              <Link to="/admin" className={linkStyle("/admin")}>
                Admin
              </Link>
            )}

            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/" className={linkStyle("/")}>
              Home
            </Link>

            <Link to="/login" className={linkStyle("/login")}>
              Login
            </Link>

            <Link to="/register" className={linkStyle("/register")}>
              Register
            </Link>
          </>
        )}

      </div>
    </div>
  );
};

export default Navbar;