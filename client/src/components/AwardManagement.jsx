
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import apiRequest from "../services/api";

function AwardManagement() {
  const { token } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    eligibilityCriteria: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await apiRequest("/awards", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      setSuccess("Award created successfully!");

      setFormData({
        title: "",
        description: "",
        eligibilityCriteria: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h2 className="mb-6 text-xl font-bold">
        Award Management
      </h2>

      {error && (
        <p className="mb-4 rounded bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      {success && (
        <p className="mb-4 rounded bg-green-100 p-3 text-green-700">
          {success}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Award Title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <textarea
          name="description"
          placeholder="Award Description"
          value={formData.description}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <textarea
          name="eligibilityCriteria"
          placeholder="Eligibility Criteria"
          value={formData.eligibilityCriteria}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Award"}
        </button>
      </form>
    </div>
  );
}

export default AwardManagement;
