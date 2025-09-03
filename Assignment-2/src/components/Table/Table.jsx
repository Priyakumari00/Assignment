const Table = ({ columns, data }) => (
  <div className="overflow-x-auto shadow-lg rounded-lg">
    <table className="w-full border border-gray-200 bg-white text-sm">
      <thead className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
        <tr>
          {columns.map((col, idx) => (
            <th key={idx} className="px-3 py-2 text-left font-semibold">
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="hover:bg-gray-100 transition">
            {columns.map((col, i) => (
              <td key={i} className="px-3 py-2 border-t text-gray-700">
                {col === "Status" ? (
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      row[col] === "Active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {row[col]}
                  </span>
                ) : (
                  row[col]
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Table;
