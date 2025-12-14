import { Link } from "react-router-dom";
import type { RawLog } from "../types/BaseTypes";

export default function Dashboard({ rawLogs }: { rawLogs: RawLog[] }) {
  const merchants = Array.from(new Set(rawLogs.map((r) => r.merchant)));

  return (
    <div className="min-h-screen bg-indigo-50 p-6">
      <h1 className="text-2xl font-bold mb-4">Merchants</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {merchants.map((m) => (
          <Link
            key={m}
            to={`/merchant/${m}`}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg"
          >
            <p className="font-semibold">{m}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
