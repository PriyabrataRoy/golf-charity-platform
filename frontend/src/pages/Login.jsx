import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setMessage("⚠️ Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);

      setMessage("✅ Login successful");

      setTimeout(() => {
        navigate("/dashboard");
      }, 800);

    } catch (err) {
      setMessage("❌ Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center">

      <div className="bg-gray-800 p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h2 className="text-2xl font-bold text-white mb-4 text-center">
          Welcome Back
        </h2>

        {/* MESSAGE */}
        {message && (
          <p className="text-center text-blue-400 mb-3">{message}</p>
        )}

        {/* LOADING */}
        {loading && (
          <p className="text-center text-gray-400 mb-3">Loading...</p>
        )}

        {/* INPUTS */}
        <input
          className="w-full bg-gray-700 text-white p-2 mb-3 rounded border border-gray-600 focus:outline-none"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full bg-gray-700 text-white p-2 mb-4 rounded border border-gray-600 focus:outline-none"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* BUTTON */}
        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          onClick={handleLogin}
        >
          Login
        </button>

        {/* REGISTER LINK */}
        <p className="text-gray-400 text-sm text-center mt-4">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-400 cursor-pointer"
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;