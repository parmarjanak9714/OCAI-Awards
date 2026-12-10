
function MyNominations() {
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
            <tr>
              <td colSpan="5" className="p-4 text-center">
                No nominations found
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MyNominations
