import { apiGet } from "@/lib/api";
import type { Job, Paginated } from "@/lib/types";
import { ActionButtons } from "@/components/ActionButtons";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/Badge";
import { EmptyState, ErrorState } from "@/components/States";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: { q?: string; skill?: string; company?: string; location?: string };
}) {
  const params = new URLSearchParams();
  if (searchParams.q) params.set("q", searchParams.q);
  if (searchParams.skill) params.set("skill", searchParams.skill);
  if (searchParams.company) params.set("company", searchParams.company);
  if (searchParams.location) params.set("location", searchParams.location);
  params.set("limit", "20");

  let data: Paginated<Job> | null = null;
  let error = false;
  try {
    data = await apiGet<Paginated<Job>>(`/jobs?${params}`);
  } catch {
    error = true;
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Contracts" subtitle={`${data?.total ?? 0} active positions`} />

      <form className="valorant-card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5">
        <input name="q" placeholder="Search" defaultValue={searchParams.q} className="valorant-input" />
        <input name="skill" placeholder="Skill (Python)" defaultValue={searchParams.skill} className="valorant-input" />
        <input name="company" placeholder="Company" defaultValue={searchParams.company} className="valorant-input" />
        <input name="location" placeholder="Location (Bengaluru)" defaultValue={searchParams.location} className="valorant-input" />
        <button type="submit" className="valorant-btn-primary">Filter</button>
      </form>

      {error && <ErrorState message="Failed to load contracts" />}
      {!error && data?.items.length === 0 && <EmptyState message="NO CONTRACTS — Run jobs scraper" />}

      <div className="grid gap-4">
        {data?.items.map((j) => (
          <article key={j.id} className="valorant-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-valorant text-xl font-semibold text-white">{j.title}</h2>
                <p className="mt-1 text-sm text-[var(--valorant-muted)]">
                  {j.company} · {j.location ?? "Location N/A"}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {j.remote_type && <Badge variant="cyan">{j.remote_type}</Badge>}
                  {j.employment_type && <Badge variant="muted">{j.employment_type}</Badge>}
                  <Badge variant="muted">{j.source_name}</Badge>
                </div>
                {j.skills.length > 0 && (
                  <p className="mt-3 text-xs text-[var(--valorant-muted)]">
                    {j.skills.map((s) => (
                      <span key={s} className="mr-2 text-[var(--valorant-cyan)]">#{s}</span>
                    ))}
                  </p>
                )}
              </div>
              {j.apply_url && (
                <a href={j.apply_url} target="_blank" rel="noreferrer" className="valorant-btn-primary shrink-0">
                  Apply
                </a>
              )}
            </div>
            <ActionButtons itemType="job" itemId={j.id} />
          </article>
        ))}
      </div>
    </div>
  );
}
