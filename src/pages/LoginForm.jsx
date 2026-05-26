import { useState } from "react";
import { USERS } from "../data/mockUsers";
import { useDispatch } from "react-redux";
import { loginStart, loginSuccess } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const loginHandler = () => {
    dispatch(loginStart());

    const matchesUser = USERS.find(
      (u) => u.username === form.username && u.password === form.password,
    );

    if (!matchesUser) {
      setError("Invalid Credentials");
      return;
    }

    dispatch(loginSuccess(matchesUser));
    navigate(`/${matchesUser.role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 p-5">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold text-white text-center mb-2">
          Welcome,
        </h1>

        <p className="text-slate-300 text-center mb-8">
          Login with your role account
        </p>

        <div className="space-y-5">
          <input
            type="text"
            placeholder="Username"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-400"
            onChange={(e) =>
              setForm({
                ...form,
                username: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-400"
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            onClick={loginHandler}
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all py-3 rounded-xl text-white font-semibold"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
