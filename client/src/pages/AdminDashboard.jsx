
import AwardManagement from "../components/AwardManagement";
import NominationManagement from "../components/NominationManagement";
import UserManagement from "../components/UserManagement";

function AdminDashboard() {
  const stats = [
    { title: "Total Registered Users", value: 0 },
    { title: "Total Nominations", value: 0 },
    { title: "Pending Nominations", value: 0 },
    { title: "Accepted Nominations", value: 0 },
    { title: "Rejected Nominations", value: 0 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-5 rounded-lg shadow"
          >
            <h3 className="text-gray-600 text-sm">
              {item.title}
            </h3>
            <p className="text-2xl font-bold mt-2">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Award Management */}
      <div className="bg-white rounded-lg shadow mb-8">
        <AwardManagement />
      </div>

      {/* Nomination Management */}
      <div className="bg-white rounded-lg shadow mb-8">
        <NominationManagement />
      </div>

      {/* User Management */}
      <div className="bg-white rounded-lg shadow mb-8">
        <UserManagement />
      </div>
    </div>
  );
}

export default AdminDashboard;
