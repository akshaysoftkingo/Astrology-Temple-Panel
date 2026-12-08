function StatusBadge({ status }) {
  const colorClass =
    status === "Pending" || status === "Processing"
      ? "bg-temple-cream text-temple-gold-dark"
      : status === "Dispatched" || status === "Completed"
        ? "bg-temple-blue-soft text-temple-blue"
        : "bg-temple-green-soft text-temple-green";

  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${colorClass}`}
    >
      {status}
    </span>
  );
}

export default function DataTable({ rows, columns }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] border-collapse text-left">
        <thead className="bg-temple-gray text-[11px] font-semibold uppercase tracking-wide text-temple-slate">
          <tr>
            {columns.map(({ key, label }) => (
              <th
                key={key}
                scope="col"
                className={`h-9 px-4 ${key === "status" ? "text-right" : ""}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-t border-temple-border-soft text-xs text-temple-brown"
            >
              {columns.map(({ key }) => (
                <td
                  key={key}
                  className={`whitespace-nowrap px-4 ${key === "id" ? "h-11 font-semibold text-temple-ink" : ""} ${key === "status" ? "text-right" : ""}`}
                >
                  {key === "status" ? (
                    <StatusBadge status={row[key]} />
                  ) : (
                    row[key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
