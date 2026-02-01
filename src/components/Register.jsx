import { useState } from "react";
import axios from "axios";

const Register = ({ setShowLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        email,
        password,
      });

      setIsError(false);
      setMsg("🎉 Account created successfully! Please login.");

      // 🔥 IMPORTANT FIX
      setTimeout(() => {
        setShowLogin("login");
      }, 1500);
    } catch (err) {
      setIsError(true);
      setMsg(err.response?.data || "Register failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleRegister}
        className="bg-white p-6 rounded-xl w-96 shadow"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        {msg && (
          <div
            className={`mb-3 text-sm p-2 rounded ${
              isError
                ? "text-red-600 bg-red-100"
                : "text-green-700 bg-green-100"
            }`}
          >
            {msg}
          </div>
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 border rounded"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Register
        </button>

        <p
          className="text-sm text-center mt-3 text-blue-600 cursor-pointer"
          onClick={() => setShowLogin("login")}
        >
          Already have an account? Login
        </p>
      </form>
    </div>
  );
};

export default Register;
