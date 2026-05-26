import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiBriefcase,
  FiCalendar,
  FiEdit,
  FiAward,
  FiTrendingUp,
} from "react-icons/fi";

const Profile = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">My Profile</h1>

          <p className="text-slate-500 mt-2 text-lg">
            Manage your personal information and account details
          </p>
        </div>

        <button className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl shadow-lg transition-all duration-300">
          <FiEdit size={20} />
          Edit Profile
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8">
          {/* Avatar */}
          <div className="w-36 h-36 rounded-3xl bg-white/10 border border-white/10 flex items-center justify-center text-6xl font-bold">
            A
          </div>

          {/* Info */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold">Ali Zaidi</h2>

            <p className="text-indigo-200 text-xl mt-2">Frontend Developer</p>

            <p className="text-slate-300 mt-5 max-w-3xl leading-7">
              Passionate frontend developer focused on building modern,
              responsive, and user-friendly web applications using React,
              Tailwind CSS, and modern JavaScript technologies.
            </p>

            <div className="flex flex-wrap gap-4 mt-6">
              <div className="bg-white/10 px-5 py-3 rounded-2xl">
                React Developer
              </div>

              <div className="bg-white/10 px-5 py-3 rounded-2xl">
                Tailwind CSS
              </div>

              <div className="bg-white/10 px-5 py-3 rounded-2xl">
                UI/UX Enthusiast
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5">
            <FiAward size={26} />
          </div>

          <h3 className="text-slate-500 text-sm">Projects Completed</h3>

          <p className="text-4xl font-bold text-slate-800 mt-3">24</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
            <FiTrendingUp size={26} />
          </div>

          <h3 className="text-slate-500 text-sm">Performance Score</h3>

          <p className="text-4xl font-bold text-slate-800 mt-3">91%</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
          <div className="w-14 h-14 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center mb-5">
            <FiBriefcase size={26} />
          </div>

          <h3 className="text-slate-500 text-sm">Experience</h3>

          <p className="text-4xl font-bold text-slate-800 mt-3">3 Years</p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Contact Info */}
        <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">
            Contact Information
          </h2>

          <div className="space-y-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <FiMail size={24} />
              </div>

              <div>
                <p className="text-slate-500 text-sm">Email Address</p>

                <h3 className="text-lg font-semibold text-slate-800">
                  ali@example.com
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <FiPhone size={24} />
              </div>

              <div>
                <p className="text-slate-500 text-sm">Phone Number</p>

                <h3 className="text-lg font-semibold text-slate-800">
                  +91 9876543210
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center">
                <FiMapPin size={24} />
              </div>

              <div>
                <p className="text-slate-500 text-sm">Location</p>

                <h3 className="text-lg font-semibold text-slate-800">
                  Meerut, India
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Work Information */}
        <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">
            Work Information
          </h2>

          <div className="space-y-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <FiBriefcase size={24} />
              </div>

              <div>
                <p className="text-slate-500 text-sm">Designation</p>

                <h3 className="text-lg font-semibold text-slate-800">
                  Frontend Developer
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <FiCalendar size={24} />
              </div>

              <div>
                <p className="text-slate-500 text-sm">Joining Date</p>

                <h3 className="text-lg font-semibold text-slate-800">
                  12 Jan 2023
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <FiTrendingUp size={24} />
              </div>

              <div>
                <p className="text-slate-500 text-sm">Current Status</p>

                <h3 className="text-lg font-semibold text-emerald-600">
                  Active Employee
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">
          Skills & Expertise
        </h2>

        <div className="flex flex-wrap gap-4">
          {[
            "React JS",
            "JavaScript",
            "Tailwind CSS",
            "Redux Toolkit",
            "HTML5",
            "CSS3",
            "Responsive Design",
            "Git & GitHub",
            "REST APIs",
            "UI/UX Design",
          ].map((skill, index) => (
            <div
              key={index}
              className="px-5 py-3 bg-indigo-50 text-indigo-700 rounded-2xl font-medium hover:bg-indigo-100 transition-all duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
