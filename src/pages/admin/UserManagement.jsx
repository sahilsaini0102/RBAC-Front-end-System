import { FiMail, FiPhone, FiMapPin, FiUsers } from "react-icons/fi";

const users = [
  {
    id: 1,
    name: "Ali Zaidi",
    role: "Frontend Developer",
    email: "ali@example.com",
    phone: "+91 9876543210",
    location: "Meerut, India",
  },
  {
    id: 2,
    name: "Aman Sharma",
    role: "UI Designer",
    email: "aman@example.com",
    phone: "+91 9876543211",
    location: "Delhi, India",
  },
  {
    id: 3,
    name: "Sara Khan",
    role: "Backend Developer",
    email: "sara@example.com",
    phone: "+91 9876543212",
    location: "Lucknow, India",
  },
  {
    id: 4,
    name: "Rohit Verma",
    role: "Project Manager",
    email: "rohit@example.com",
    phone: "+91 9876543213",
    location: "Noida, India",
  },
];

const UserManagement = () => {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">User Management</h1>

          <p className="text-slate-500 mt-2">Manage all platform users</p>
        </div>

        <div className="bg-indigo-600 text-white px-5 py-3 rounded-2xl flex items-center gap-2 shadow-lg">
          <FiUsers size={20} />
          <span>{users.length} Users</span>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Avatar */}
            <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold mb-5">
              {user.name.charAt(0)}
            </div>

            {/* Name */}
            <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>

            <p className="text-indigo-600 font-medium mt-1">{user.role}</p>

            {/* Info */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 text-slate-600">
                <FiMail />
                <span className="text-sm">{user.email}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <FiPhone />
                <span className="text-sm">{user.phone}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <FiMapPin />
                <span className="text-sm">{user.location}</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl transition-all">
                View
              </button>

              <button className="flex-1 border border-slate-300 hover:bg-slate-100 py-2 rounded-xl transition-all">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
