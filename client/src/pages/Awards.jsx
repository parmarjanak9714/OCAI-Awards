import { useNavigate } from "react-router-dom";
function Awards() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-6 text-3xl font-bold">OCAI Awards 2026</h1>

      <input
        type="text"
        placeholder="Search Awards"
        className="mb-6 w-full rounded border bg-white p-3"
      />

      <div className="rounded-lg bg-white p-6 shadow">
        <h2 className="text-xl font-bold">Award Title</h2>

        <p className="mt-2 text-gray-600">Award Description</p>

        <p className="mt-2 text-gray-600">Eligibility Criteria</p>

        <button
          onClick={() => navigate("/nomination")}
          className="mt-4 rounded bg-blue-600 px-5 py-2 text-white"
        >
          Nominate Now
        </button>
      </div>
    </div>
  );
}

export default Awards;
