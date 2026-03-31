import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await API.post("/auth/register", form);

      setMessage("✅ Registered successfully");

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (err) {
      setMessage("❌ Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center">

     <div className="bg-gray-800 p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h2 className="text-2xl font-bold text-white mb-4 text-center">
          Create Account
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
          placeholder="Name"
          className="w-full bg-gray-700 text-white p-2 mb-3 rounded border border-gray-600 focus:outline-none"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          className="w-full bg-gray-700 text-white p-2 mb-3 rounded border border-gray-600 focus:outline-none"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full bg-gray-700 text-white p-2 mb-4 rounded border border-gray-600 focus:outline-none"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        {/* BUTTON */}
        <button
          onClick={handleRegister}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
        >
          Register
        </button>

        {/* LOGIN LINK */}
        <p className="text-gray-400 text-sm text-center mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 cursor-pointer"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Register;