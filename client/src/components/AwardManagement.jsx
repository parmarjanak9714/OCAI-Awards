
function AwardManagement() {
  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h2 className="mb-6 text-xl font-bold">
        Award Management
      </h2>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Award Title"
          className="w-full rounded border p-3"
        />

        <textarea
          placeholder="Award Description"
          className="w-full rounded border p-3"
        />

        <textarea
          placeholder="Eligibility Criteria"
          className="w-full rounded border p-3"
        />

        <button
          type="submit"
          className="rounded bg-blue-600 px-5 py-2 text-white"
        >
          Create Award
        </button>
      </form>
    </div>
  )
}

export default AwardManagement
