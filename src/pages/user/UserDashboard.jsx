import {
  FiUser,
  FiClock,
  FiCheckCircle,
  FiTrendingUp,
  FiCalendar,
  FiAward,
} from "react-icons/fi";

const activities = [
  {
    title: "Completed Dashboard UI Task",
    time: "2 hours ago",
  },
  {
    title: "Submitted Weekly Report",
    time: "Yesterday",
  },
  {
    title: "Joined Team Meeting",
    time: "Monday",
  },
];

const UserDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">User Dashboard</h1>

        <p className="text-slate-500 mt-2 text-lg">
          Welcome back 👋 Here's your workspace overview
        </p>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-violet-800 to-slate-900 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-3">Personal Workspace</h2>

            <p className="text-slate-300 leading-7 max-w-2xl">
              Track your daily progress, manage assigned tasks, monitor
              performance, and stay updated with your recent activities and
              achievements.
            </p>

            <button className="mt-6 bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              View Tasks
            </button>
          </div>

          {/* Profile Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-6 w-full max-w-sm">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center text-3xl font-bold">
                A
              </div>

              <div>
                <h3 className="text-2xl font-bold">Ali Zaidi</h3>

                <p className="text-slate-300">Frontend Developer</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-slate-300">Productivity</span>

                <span className="font-semibold">91%</span>
              </div>

              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="w-[91%] h-full bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 hover:shadow-2xl transition-all duration-300">
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5">
            <FiCheckCircle size={26} />
          </div>

          <h3 className="text-slate-500 text-sm">Tasks Completed</h3>

          <p className="text-4xl font-bold text-slate-800 mt-3">28</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 hover:shadow-2xl transition-all duration-300">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
            <FiClock size={26} />
          </div>

          <h3 className="text-slate-500 text-sm">Hours Worked</h3>

          <p className="text-4xl font-bold text-slate-800 mt-3">164h</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 hover:shadow-2xl transition-all duration-300">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-5">
            <FiTrendingUp size={26} />
          </div>

          <h3 className="text-slate-500 text-sm">Performance</h3>

          <p className="text-4xl font-bold text-slate-800 mt-3">89%</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 hover:shadow-2xl transition-all duration-300">
          <div className="w-14 h-14 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center mb-5">
            <FiAward size={26} />
          </div>

          <h3 className="text-slate-500 text-sm">Achievements</h3>

          <p className="text-4xl font-bold text-slate-800 mt-3">12</p>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Recent Activity
          </h2>

          <div className="space-y-5">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-slate-100 pb-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <FiUser size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-700">
                      {activity.title}
                    </h3>

                    <p className="text-sm text-slate-500">Activity update</p>
                  </div>
                </div>

                <span className="text-sm text-slate-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <FiCalendar size={32} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">Upcoming Schedule</h2>

              <p className="text-slate-200">Your next activities</p>
            </div>
          </div>

          <div className="space-y-5 mt-8">
            <div className="bg-white/10 rounded-2xl p-5">
              <h3 className="font-semibold text-lg">Team Standup Meeting</h3>

              <p className="text-slate-200 mt-1">Tomorrow • 10:00 AM</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              <h3 className="font-semibold text-lg">UI Review Session</h3>

              <p className="text-slate-200 mt-1">Friday • 2:30 PM</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              <h3 className="font-semibold text-lg">Project Deadline</h3>

              <p className="text-slate-200 mt-1">Monday • 11:59 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
