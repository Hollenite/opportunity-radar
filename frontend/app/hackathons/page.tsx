import { apiGet } from "@/lib/api";
import type { Hackathon, Paginated } from "@/lib/types";
import { ActionButtons } from "@/components/ActionButtons";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/Badge";
import { EmptyState, ErrorState } from "@/components/States";

export default async function HackathonsPage() {
  let data: Paginated<Hackathon> | null = null;
  let error = false;
  try {
    data = await apiGet<Paginated<Hackathon>>("/hackathons?limit=20");
  } catch {
    error = true;
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Hackathons" subtitle={`${data?.total ?? 0} upcoming hackathons`} />

      {error && <ErrorState message="Failed to load hackathons" />}
      {!error && data?.items.length === 0 && <EmptyState message="No hackathons — run hackathons scraper" />}

      <div className="grid gap-4 md:grid-cols-2">
        {data?.items.map((h) => (
          <article key={h.id} className="valorant-card p-5">
            <h2 className="font-valorant text-xl font-semibold text-white">{h.name}</h2>
            <p className="mt-1 text-sm text-[var(--valorant-muted)]">{h.organizer ?? "Unknown org"}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {h.mode && <Badge variant="cyan">{h.mode}</Badge>}
              {h.location && <Badge variant="muted">{h.location}</Badge>}
            </div>
            {h.registration_deadline && (
              <p className="mt-3 font-valorant text-xs tracking-wider text-[var(--valorant-red)]">
                DEADLINE: {new Date(h.registration_deadline).toLocaleDateString()}
              </p>
            )}
            {h.prize_text && <p className="mt-1 text-sm text-green-400">{h.prize_text}</p>}
            {h.url && (
              <a href={h.url} target="_blank" rel="noreferrer" className="valorant-btn-primary mt-4 inline-flex">
                Register
              </a>
            )}
            <ActionButtons itemType="hackathon" itemId={h.id} />
          </article>
        ))}
      </div>
    </div>
  );
}
