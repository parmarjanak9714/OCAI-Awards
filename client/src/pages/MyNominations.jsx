import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import apiRequest from "../services/api";

function MyNominations() {
  const { token } = useContext(AuthContext);

  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNominations = async () => {
      try {
        const data = await apiRequest("/nominations/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setNominations(data.nominations || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchNominations();
    } else {
      setError("Please login to view your nominations.");
      setLoading(false);
    }
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-6 text-2xl font-bold">
        My Nominations
      </h1>

      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-4">Nomination ID</th>
              <th className="p-4">Award Title</th>
              <th className="p-4">Nominee Information</th>
              <th className="p-4">Submission Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  Loading nominations...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td
                  colSpan="5"
                  className="p-4 text-center text-red-600"
                >
                  {error}
                </td>
              </tr>
            ) : nominations.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  No nominations found
                </td>
              </tr>
            ) : (
              nominations.map((nomination) => (
                <tr
                  key={nomination._id}
                  className="border-t"
                >
                  <td className="p-4">
                    {nomination.nominationId}
                  </td>

                  <td className="p-4">
                    {nomination.award?.title || "N/A"}
                  </td>

                  <td className="p-4">
                    <p>
                      <strong>Name:</strong>{" "}
                      {nomination.nomineeName}
                    </p>
                    <p>
                      <strong>Type:</strong>{" "}
                      {nomination.nomineeType}
                    </p>
                    <p>
                      <strong>Email:</strong>{" "}
                      {nomination.email}
                    </p>
                  </td>

                  <td className="p-4">
                    {new Date(
                      nomination.createdAt
                    ).toLocaleDateString("en-IN")}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded px-3 py-1 text-sm ${
                        nomination.status === "Accepted"
                          ? "bg-green-100 text-green-700"
                          : nomination.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {nomination.status}
                    </span>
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

export default MyNominations;