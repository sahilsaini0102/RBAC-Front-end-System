import {
  FiDownload,
  FiFileText,
  FiTrendingUp,
  FiUsers,
  FiCalendar,
  FiCheckCircle,
} from "react-icons/fi";

const reports = [
  {
    title: "Monthly Performance Report",
    date: "May 2026",
    status: "Completed",
    icon: FiTrendingUp,
  },
  {
    title: "Employee Productivity Report",
    date: "April 2026",
    status: "Completed",
    icon: FiUsers,
  },
  {
    title: "Project Delivery Report",
    date: "March 2026",
    status: "Pending",
    icon: FiFileText,
  },
  {
    title: "Attendance Summary",
    date: "May 2026",
    status: "Completed",
    icon: FiCalendar,
  },
];

const Reports = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Reports Dashboard
          </h1>

          <p className="text-slate-500 mt-2 text-lg">
            Analyze team performance and business insights
          </p>
        </div>

        <button className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl shadow-lg transition-all duration-300">
          <FiDownload size={20} />
          Export Reports
        </button>
      </div>

      {/* Overview Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 rounded-3xl p-8 text-white shadow-2xl">
        <h2 className="text-3xl font-bold mb-3">Reports & Analytics Center</h2>

        <p className="text-slate-300 max-w-3xl leading-7">
          Access detailed reports about project progress, employee productivity,
          team performance, and operational insights. Use these reports to
          improve decision-making and track organizational growth.
        </p>

        <div className="flex gap-4 mt-6 flex-wrap">
          <button className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
            Generate Report
          </button>

          <button className="border border-white/30 px-6 py-3 rounded-2xl hover:bg-white/10 transition-all duration-300">
            View Analytics
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
          <h3 className="text-slate-500 text-sm">Total Reports</h3>

          <p className="text-4xl font-bold text-slate-800 mt-3">128</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
          <h3 className="text-slate-500 text-sm">Completed Reports</h3>

          <p className="text-4xl font-bold text-emerald-600 mt-3">96</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
          <h3 className="text-slate-500 text-sm">Pending Reports</h3>

          <p className="text-4xl font-bold text-amber-500 mt-3">12</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
          <h3 className="text-slate-500 text-sm">Team Efficiency</h3>

          <p className="text-4xl font-bold text-indigo-600 mt-3">91%</p>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Recent Reports</h2>

          <button className="text-indigo-600 font-semibold hover:underline">
            View All
          </button>
        </div>

        <div className="space-y-5">
          {reports.map((report, index) => {
            const Icon = report.icon;

            return (
              <div
                key={index}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 border border-slate-200 rounded-2xl p-5 hover:shadow-lg transition-all duration-300"
              >
                {/* Left */}
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Icon size={26} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-800">
                      {report.title}
                    </h3>

                    <p className="text-slate-500 text-sm mt-1">
                      Generated: {report.date}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-4">
                  <div
                    className={`px-4 py-2 rounded-xl text-sm font-medium
                    ${
                      report.status === "Completed"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {report.status}
                  </div>

                  <button className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-xl transition-all duration-300">
                    <FiDownload size={18} />
                    Download
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Insights */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
            <FiCheckCircle size={32} />
          </div>

          <div>
            <h2 className="text-3xl font-bold">Performance Insights</h2>

            <p className="text-slate-100 mt-3 leading-7 max-w-3xl">
              Your teams have shown a 15% improvement in productivity this
              quarter. Project completion rates are increasing steadily and
              overall operational performance remains strong.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
