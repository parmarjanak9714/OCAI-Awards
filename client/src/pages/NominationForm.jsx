
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import apiRequest from "../services/api";

function NominationForm() {
  const { token } = useContext(AuthContext);

  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    nomineeType: "",
    nomineeName: "",
    award: "",
    ageGroup: "",
    mobile: "",
    email: "",
    socialProfileUrl: "",
    biography: "",
    guardianInfo: "",
  });

  const isMinor = /8\s*[-–]\s*17/.test(formData.ageGroup);

  useEffect(() => {
    const fetchAwards = async () => {
      try {
        const data = await apiRequest("/awards");
        setAwards(data.awards);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchAwards();
  }, []);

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
      const data = await apiRequest("/nominations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      setSuccess(
        `Nomination submitted successfully! Your Nomination ID is: ${data.nomination.nominationId}`
      );

      setFormData({
        nomineeType: "",
        nomineeName: "",
        award: "",
        ageGroup: "",
        mobile: "",
        email: "",
        socialProfileUrl: "",
        biography: "",
        guardianInfo: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow">
        <h1 className="mb-6 text-2xl font-bold">
          Nomination Form
        </h1>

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
          <select
            name="nomineeType"
            value={formData.nomineeType}
            onChange={handleChange}
            required
            className="w-full rounded border p-3"
          >
            <option value="">Nominate For</option>
            <option value="Self">Self</option>
            <option value="Someone">Someone</option>
          </select>

          <input
            type="text"
            name="nomineeName"
            placeholder="Nominee Name"
            value={formData.nomineeName}
            onChange={handleChange}
            required
            className="w-full rounded border p-3"
          />

          <select
            name="award"
            value={formData.award}
            onChange={handleChange}
            required
            className="w-full rounded border p-3"
          >
            <option value="">Select Award Category</option>
            {awards.map((award) => (
              <option key={award._id} value={award._id}>
                {award.title}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="ageGroup"
            placeholder="Age Group"
            value={formData.ageGroup}
            onChange={handleChange}
            required
            className="w-full rounded border p-3"
          />

          {isMinor && (
            <textarea
              name="guardianInfo"
              placeholder="Parent / Legal Guardian Information"
              value={formData.guardianInfo}
              onChange={handleChange}
              required
              rows="3"
              className="w-full rounded border p-3"
            />
          )}

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            required
            className="w-full rounded border p-3"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded border p-3"
          />

          <input
            type="url"
            name="socialProfileUrl"
            placeholder="Social Media Profile URL"
            value={formData.socialProfileUrl}
            onChange={handleChange}
            required
            className="w-full rounded border p-3"
          />

          <textarea
            name="biography"
            placeholder="Introduction / Short Biography"
            value={formData.biography}
            onChange={handleChange}
            required
            rows="4"
            className="w-full rounded border p-3"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-blue-600 p-3 text-white disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Nomination"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default NominationForm;
