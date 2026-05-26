import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ROLE_CONFIG } from "../routes/roleConfig";
import { logout } from "../features/auth/authSlice";
import { FiLogOut } from "react-icons/fi";

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const menuItems = ROLE_CONFIG[user?.role]?.menu || [];

  const logoutHandler = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5 flex flex-col justify-between">
      {/* Top Section */}
      <div>
        <h1 className="text-2xl font-bold mb-10">Role Dashboard</h1>

        <div className="space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                end
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
                  ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Bottom Logout Button */}
      <button
        onClick={logoutHandler}
        className="flex items-center justify-center gap-3 w-full bg-red-500 hover:bg-red-600 transition-all duration-300 py-3 rounded-2xl font-semibold shadow-lg"
      >
        <FiLogOut size={20} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
