import { apiGet } from "@/lib/api";
import type { Article, Paginated } from "@/lib/types";
import { ActionButtons } from "@/components/ActionButtons";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/Badge";
import { EmptyState, ErrorState } from "@/components/States";

export default async function NewsPage({
  searchParams,
}: {
  searchParams: { q?: string; category?: string };
}) {
  const params = new URLSearchParams();
  if (searchParams.q) params.set("q", searchParams.q);
  if (searchParams.category) params.set("category", searchParams.category);
  params.set("limit", "20");

  let data: Paginated<Article> | null = null;
  let error = false;
  try {
    data = await apiGet<Paginated<Article>>(`/news?${params}`);
  } catch {
    error = true;
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Intel Feed" subtitle={`${data?.total ?? 0} reports in database`} />

      <form className="valorant-card flex flex-wrap gap-3 p-4">
        <input name="q" placeholder="Search intel..." defaultValue={searchParams.q} className="valorant-input max-w-xs" />
        <input name="category" placeholder="Category" defaultValue={searchParams.category} className="valorant-input max-w-xs" />
        <button type="submit" className="valorant-btn-primary">Scan</button>
      </form>

      {error && <ErrorState message="Failed to load intel feed" />}
      {!error && data?.items.length === 0 && <EmptyState message="NO INTEL — Run news scraper" />}

      <div className="grid gap-4">
        {data?.items.map((a) => (
          <article key={a.id} className="valorant-card p-5">
            <a href={a.url ?? "#"} target="_blank" rel="noreferrer"
              className="font-valorant text-xl font-semibold text-white hover:text-[var(--valorant-red)]">
              {a.title}
            </a>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="muted">{a.source_name}</Badge>
              <Badge>{a.category}</Badge>
              {a.score != null && <Badge variant="cyan">↑ {a.score}</Badge>}
            </div>
            {a.summary && <p className="mt-3 text-sm leading-relaxed text-[var(--valorant-muted)] line-clamp-2">{a.summary}</p>}
            <ActionButtons itemType="article" itemId={a.id} />
          </article>
        ))}
      </div>
    </div>
  );
}
