import { Link } from "react-router-dom";
import type { MateriSummary } from "../../lib/api";
import { Card } from "../ui/Card";

export function MateriRow({ materi, index }: { materi: MateriSummary; index: number }) {
  return (
    <Link to={`/materi/${materi.id}`} className="block">
      <Card className="mb-3 flex items-center gap-3 p-3">
        <span className="font-reading text-2xl font-semibold italic text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-ui text-sm font-extrabold">{materi.bab}</p>
          <p className="text-xs font-semibold text-ink-soft">
            {materi.mapel} · {materi.fase}
          </p>
        </div>
        <span className="text-ink-soft">›</span>
      </Card>
    </Link>
  );
}
