
import { useState } from "react";

function NominationManagement() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const nominations = [];

  const filteredNominations = nominations.filter((item) => {
    const matchesSearch =
      item.nominationId
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      item.nomineeName
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || item.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">
        Nomination Management
      </h2>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search nominations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg p-3 flex-1"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">Nomination ID</th>
              <th className="border p-3">Nominee Name</th>
              <th className="border p-3">Award Category</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Nominee Details</th>
              <th className="border p-3">Admin Remarks</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredNominations.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="text-center p-5 text-gray-500"
                >
                  No nominations found
                </td>
              </tr>
            ) : (
              filteredNominations.map((item) => (
                <tr key={item._id}>
                  <td className="border p-3">
                    {item.nominationId}
                  </td>
                  <td className="border p-3">
                    {item.nomineeName}
                  </td>
                  <td className="border p-3">
                    {item.awardTitle}
                  </td>
                  <td className="border p-3">
                    {item.status}
                  </td>
                  <td className="border p-3">
                    {item.details}
                  </td>
                  <td className="border p-3">
                    {item.adminRemarks}
                  </td>
                  <td className="border p-3">
                    <button className="bg-green-600 text-white px-3 py-1 rounded mr-2">
                      Accept
                    </button>
                    <button className="bg-red-600 text-white px-3 py-1 rounded">
                      Reject
                    </button>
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

export default NominationManagement;
