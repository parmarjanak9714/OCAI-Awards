
function UserManagement() {
  const users = [];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">
        User Management
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">User Name</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">User Details</th>
              <th className="border p-3">Associated Nominations</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="text-center p-5 text-gray-500"
                >
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user._id}>
                  <td className="border p-3">{user.name}</td>
                  <td className="border p-3">{user.email}</td>
                  <td className="border p-3">
                    {user.details}
                  </td>
                  <td className="border p-3">
                    {user.nominations}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserManagement;
