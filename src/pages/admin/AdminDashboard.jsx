import { FiUsers, FiShield, FiActivity, FiDatabase } from "react-icons/fi";

const stats = [
  {
    title: "Total Users",
    value: "1,248",
    icon: FiUsers,
    color: "from-indigo-500 to-indigo-700",
  },
  {
    title: "Active Sessions",
    value: "342",
    icon: FiActivity,
    color: "from-emerald-500 to-emerald-700",
  },
  {
    title: "System Security",
    value: "98%",
    icon: FiShield,
    color: "from-pink-500 to-rose-700",
  },
  {
    title: "Database Health",
    value: "99.9%",
    icon: FiDatabase,
    color: "from-amber-500 to-orange-700",
  },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">Admin Dashboard</h1>

        <p className="text-slate-500 mt-2 text-lg">Welcome, Admin</p>
      </div>

      {/* Info Banner */}
      <div className="bg-linear-to-r from-slate-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white shadow-2xl">
        <h2 className="text-3xl font-bold mb-3">System Overview</h2>

        <p className="text-slate-300 max-w-3xl leading-7">
          As an administrator, you have full access to manage users, monitor
          system activity, control permissions, and maintain platform security.
          This dashboard gives you a complete overview of system performance and
          user engagement.
        </p>

        <button className="mt-6 bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
          Manage Platform
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-linear-to-br ${item.color} flex items-center justify-center text-white mb-5`}
              >
                <Icon size={26} />
              </div>

              <h3 className="text-slate-500 text-sm font-medium">
                {item.title}
              </h3>

              <p className="text-3xl font-bold text-slate-800 mt-2">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Recent Activity
        </h2>

        <div className="space-y-5">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <p className="font-semibold text-slate-700">
                New user registered
              </p>

              <p className="text-sm text-slate-500">
                Ali Zaidi joined the platform
              </p>
            </div>

            <span className="text-sm text-slate-400">2 min ago</span>
          </div>

          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <p className="font-semibold text-slate-700">
                Database backup completed
              </p>

              <p className="text-sm text-slate-500">
                System backup generated successfully
              </p>
            </div>

            <span className="text-sm text-slate-400">1 hour ago</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-700">
                Security update installed
              </p>

              <p className="text-sm text-slate-500">
                Latest security patches applied
              </p>
            </div>

            <span className="text-sm text-slate-400">Today</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
