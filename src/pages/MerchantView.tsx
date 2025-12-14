import { Link, useNavigate, useParams } from "react-router-dom";
import type { ProcessedLog } from "../types/BaseTypes";

export default function MerchantView({
  processed,
}: {
  processed: ProcessedLog[];
}) {
  const navigate = useNavigate();
  const { merchantName } = useParams();
  const merchant = decodeURIComponent(merchantName!);

  const projects = processed.filter((p) => p.merchant === merchant);

  return (
    <div className="min-h-screen bg-indigo-50 p-6">
      <button
        onClick={() => navigate(-1)}
        className="text-indigo-600 font-medium mb-4 cursor-pointer"
      >
        ← Back to Dashboard
      </button>
      <h2 className="text-xl font-bold mb-4">Projects</h2>
      <div className="space-y-3">
        {projects.map((p) => (
          <Link
            key={p.projectName}
            to={`/project/${encodeURIComponent(p.projectName)}`}
            className="block bg-white p-4 rounded-xl shadow"
          >
            <p className="font-medium">{p.projectName}</p>
            <p className="text-sm text-gray-500">Phase: {p.phase}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
