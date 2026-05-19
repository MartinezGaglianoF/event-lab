import type { AppEvent } from "@/lib/events";

type Props = {
  events: AppEvent[];
  limit?: number;
};

export function RecentEventsTable({ events, limit = 20 }: Props) {
  const recent = [...events].reverse().slice(0, limit);

  if (recent.length === 0) {
    return (
      <p className="text-sm text-slate-500 italic">No events yet.</p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-slate-500 border-b border-slate-200">
            <th className="py-2 pr-4 font-semibold">Time</th>
            <th className="py-2 pr-4 font-semibold">Event</th>
            <th className="py-2 pr-4 font-semibold">Properties</th>
          </tr>
        </thead>
        <tbody>
          {recent.map((event, i) => (
            <tr
              key={`${event.timestamp}-${i}`}
              className="border-b border-slate-100"
            >
              <td className="py-2 pr-4 text-slate-500 font-mono text-xs whitespace-nowrap">
                {new Date(event.timestamp).toLocaleString()}
              </td>
              <td className="py-2 pr-4 font-medium text-blue-600">
                {event.name}
              </td>
              <td className="py-2 pr-4 font-mono text-xs text-slate-600">
                {Object.keys(event.properties).length > 0
                  ? JSON.stringify(event.properties)
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
