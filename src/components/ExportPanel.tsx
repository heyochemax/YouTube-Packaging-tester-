"use client";

import { ExportRecord } from "@/lib/types";

export default function ExportPanel({
  onExportPng,
  onExportJson,
  records
}: {
  onExportPng: () => Promise<void>;
  onExportJson: () => Promise<void>;
  records: ExportRecord[];
}) {
  return (
    <section className="space-y-3 rounded-2xl border border-slate-300/60 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <h2 className="text-lg font-semibold">Export</h2>
      <div className="flex gap-2">
        <button onClick={() => void onExportPng()} className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white dark:bg-slate-200 dark:text-slate-900">Export PNG</button>
        <button onClick={() => void onExportJson()} className="rounded-lg border px-4 py-2 text-sm">Export JSON report</button>
      </div>
      <ul className="max-h-28 space-y-1 overflow-auto text-xs opacity-80">
        {records.map((r) => (
          <li key={`${r.timestamp}-${r.name}`}>{r.timestamp} · {r.name}</li>
        ))}
      </ul>
    </section>
  );
}
