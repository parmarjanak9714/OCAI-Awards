import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import apiRequest from "../services/api";

function NominationManagement() {
  const { token } = useContext(AuthContext);

  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const fetchNominations = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (search) params.append("search", search);
        if (status) params.append("status", status);

        const data = await apiRequest(
          `/admin/nominations?${params.toString()}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setNominations(data.nominations || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchNominations();
    }
  }, [token, search, status]);

  const updateStatus = async (id, newStatus) => {
    const adminRemarks = window.prompt("Enter admin remarks:");

    if (adminRemarks === null) return;

    try {
      await apiRequest(`/admin/nominations/${id}/status`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: newStatus,
          adminRemarks,
        }),
      });

      const params = new URLSearchParams();

      if (search) params.append("search", search);
      if (status) params.append("status", status);

      const data = await apiRequest(
        `/admin/nominations?${params.toString()}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNominations(data.nominations || []);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="mt-8 rounded-lg bg-white p-6 shadow">
      <h2 className="mb-5 text-xl font-bold">
        Nomination Management
      </h2>

      <div className="mb-5 flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search nominations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded border p-2"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded border p-2"
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {loading ? (
        <p>Loading nominations...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Nomination ID</th>
                <th className="p-3">Award</th>
                <th className="p-3">Nominee</th>
                <th className="p-3">User</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {nominations.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-4 text-center">
                    No nominations found
                  </td>
                </tr>
              ) : (
                nominations.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="p-3">
                      {item.nominationId}
                    </td>

                    <td className="p-3">
                      {item.award?.title || "N/A"}
                    </td>

                    <td className="p-3">
                      {item.nomineeName}
                    </td>

                    <td className="p-3">
                      {item.user?.name || "N/A"}
                    </td>

                    <td className="p-3">
                      {item.status}
                    </td>

                    <td className="p-3">
                      {item.status === "Pending" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              updateStatus(item._id, "Accepted")
                            }
                            className="rounded bg-green-600 px-3 py-1 text-white"
                          >
                            Accept
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(item._id, "Rejected")
                            }
                            className="rounded bg-red-600 px-3 py-1 text-white"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default NominationManagement;