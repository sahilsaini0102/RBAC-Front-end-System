import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { USERS } from "../data/mockUsers";
import { loginStart, loginSuccess } from "../features/auth/authSlice";

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // State Management
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Generic input handler to keep JSX clean and scannable
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error message when user starts typing again
    if (errorMessage) setErrorMessage("");
  };

  const handleLogin = (e) => {
    e.preventDefault(); // Prevent page refresh on submit
    dispatch(loginStart());

    // Check credentials against local mock data
    const foundUser = USERS.find(
      (user) =>
        user.username === formData.username &&
        user.password === formData.password,
    );

    if (!foundUser) {
      setErrorMessage("Invalid credentials. Please try again.");
      return;
    }

    dispatch(loginSuccess(foundUser));

    // Dynamically route based on user privileges (e.g., /admin, /student)
    navigate(`/${foundUser.role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900">
      <div className="w-full max-w-md p-8 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome,</h1>
          <p className="text-slate-300">Login with your role account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white outline-none focus:border-indigo-400 transition-all"
              required
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white outline-none focus:border-indigo-400 transition-all"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-100 transition-all focus:outline-none"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          {errorMessage && (
            <p className="text-red-400 text-sm font-medium pl-1 animate-pulse">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] transition-all rounded-xl text-white font-semibold shadow-lg cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
