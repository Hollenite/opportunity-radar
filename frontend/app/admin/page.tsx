"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import type { ScrapeRun } from "@/lib/types";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/Badge";
import { ErrorState } from "@/components/States";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [runs, setRuns] = useState<ScrapeRun[]>([]);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/scrape-runs`, {
        headers: { "X-Admin-Password": password },
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Unauthorized");
      setRuns(await res.json());
      setError("");
    } catch {
      setError("ACCESS DENIED — Invalid credentials");
      setRuns([]);
    }
  };

  useEffect(() => {
    if (password.length >= 4) load();
  }, [password]);

  return (
    <div className="space-y-6">
      <PageHeader title="Control" subtitle="Scraper operations log" />

      <div className="valorant-card p-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin passphrase"
          className="valorant-input max-w-sm"
        />
      </div>

      {error && <ErrorState message={error} />}

      <div className="valorant-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--valorant-border)] text-left font-valorant text-xs tracking-widest text-[var(--valorant-muted)]">
              <th className="p-3">Source</th>
              <th className="p-3">Module</th>
              <th className="p-3">Status</th>
              <th className="p-3">Found</th>
              <th className="p-3">Inserted</th>
              <th className="p-3">Started</th>
            </tr>
          </thead>
          <tbody>
            {runs.map((r) => (
              <tr key={r.id} className="border-b border-[var(--valorant-border)]/50 hover:bg-white/5">
                <td className="p-3 text-white">{r.source_name}</td>
                <td className="p-3"><Badge variant="muted">{r.module}</Badge></td>
                <td className="p-3">
                  <Badge variant={r.status === "success" ? "cyan" : "default"}>{r.status}</Badge>
                </td>
                <td className="p-3">{r.items_found}</td>
                <td className="p-3 text-[var(--valorant-red)]">{r.items_inserted}</td>
                <td className="p-3 text-[var(--valorant-muted)]">{new Date(r.started_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
