
function NominationForm() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow">
        <h1 className="mb-6 text-2xl font-bold">
          Nomination Form
        </h1>

        <form className="space-y-4">
          <select className="w-full rounded border p-3">
            <option value="">Nominate For</option>
            <option value="self">Self</option>
            <option value="someone">Someone</option>
          </select>

          <input
            type="text"
            placeholder="Nominee Name"
            className="w-full rounded border p-3"
          />

          <input
            type="text"
            placeholder="Award Category"
            className="w-full rounded border p-3"
          />

          <input
            type="text"
            placeholder="Age Group"
            className="w-full rounded border p-3"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full rounded border p-3"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded border p-3"
          />

          <input
            type="url"
            placeholder="Social Media Profile URL"
            className="w-full rounded border p-3"
          />

          <textarea
            placeholder="Introduction / Short Biography"
            className="w-full rounded border p-3"
            rows="4"
          />

          <button
            type="submit"
            className="w-full rounded bg-blue-600 p-3 text-white"
          >
            Submit Nomination
          </button>
        </form>
      </div>
    </div>
  )
}

export default NominationForm
