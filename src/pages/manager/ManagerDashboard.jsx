import {
  FiBarChart2,
  FiClipboard,
  FiTrendingUp,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";

const managerStats = [
  {
    title: "Projects Running",
    value: "12",
    icon: FiClipboard,
    color: "from-indigo-500 to-indigo-700",
  },
  {
    title: "Team Members",
    value: "48",
    icon: FiUsers,
    color: "from-emerald-500 to-emerald-700",
  },
  {
    title: "Tasks Completed",
    value: "326",
    icon: FiCheckCircle,
    color: "from-pink-500 to-rose-700",
  },
  {
    title: "Growth Rate",
    value: "+18%",
    icon: FiTrendingUp,
    color: "from-amber-500 to-orange-700",
  },
];

const ManagerDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">Manager Dashboard</h1>

        <p className="text-slate-500 mt-2 text-lg">Welcome, Manager</p>
      </div>

      {/* Hero Section */}
      <div className="bg-linear-to-r from-emerald-900 via-teal-800 to-slate-900 rounded-3xl p-8 text-white shadow-2xl">
        <h2 className="text-3xl font-bold mb-3">Team Performance Overview</h2>

        <p className="text-slate-200 max-w-3xl leading-7">
          As a manager, you can monitor team productivity, track ongoing
          projects, analyze reports, and ensure efficient collaboration between
          departments. This dashboard helps you manage workflows and boost
          overall team performance.
        </p>

        <button className="mt-6 bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
          View Reports
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {managerStats.map((item, index) => {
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

      {/* Performance Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Team Activity */}
        <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Team Activity
          </h2>

          <div className="space-y-5">
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <p className="font-semibold text-slate-700">
                  UI Team completed dashboard design
                </p>

                <p className="text-sm text-slate-500">
                  Design system updated successfully
                </p>
              </div>

              <span className="text-sm text-slate-400">30 min ago</span>
            </div>

            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <p className="font-semibold text-slate-700">
                  Backend API deployed
                </p>

                <p className="text-sm text-slate-500">
                  Production server updated
                </p>
              </div>

              <span className="text-sm text-slate-400">2 hours ago</span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-700">
                  Weekly sprint planning completed
                </p>

                <p className="text-sm text-slate-500">
                  Tasks assigned to all teams
                </p>
              </div>

              <span className="text-sm text-slate-400">Today</span>
            </div>
          </div>
        </div>

        {/* Analytics Card */}
        <div className="bg-linear-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <FiBarChart2 size={32} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">Productivity Analytics</h2>

              <p className="text-slate-200">Team efficiency is increasing</p>
            </div>
          </div>

          <div className="space-y-5 mt-8">
            <div>
              <div className="flex justify-between mb-2">
                <span>Project Completion</span>
                <span>82%</span>
              </div>

              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="w-[82%] h-full bg-white rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Team Productivity</span>
                <span>91%</span>
              </div>

              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="w-[91%] h-full bg-white rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Task Accuracy</span>
                <span>95%</span>
              </div>

              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="w-[95%] h-full bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
