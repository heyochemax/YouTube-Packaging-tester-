"use client";

import { AppState } from "@/lib/types";

export default function Uploader({
  state,
  onChange,
  onImage,
  onImageB
}: {
  state: AppState;
  onChange: (partial: Partial<AppState>) => void;
  onImage: (file: File, variant: "A" | "B") => void;
  onImageB?: boolean;
}) {
  return (
    <section className="space-y-3 rounded-2xl border border-slate-300/60 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <h2 className="text-lg font-semibold">Upload Panel</h2>
      <div>
        <label className="text-sm">Thumbnail (A)</label>
        <input
          type="file"
          accept="image/png,image/jpeg"
          className="mt-1 block w-full text-sm"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImage(file, "A");
          }}
        />
      </div>
      {onImageB && (
        <div>
          <label className="text-sm">Thumbnail (B)</label>
          <input
            type="file"
            accept="image/png,image/jpeg"
            className="mt-1 block w-full text-sm"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImage(file, "B");
            }}
          />
        </div>
      )}
      <input className="w-full rounded border p-2 text-sm dark:bg-slate-950" placeholder="Video title" value={state.title} onChange={(e) => onChange({ title: e.target.value })} />
      {state.compareMode && (
        <input className="w-full rounded border p-2 text-sm dark:bg-slate-950" placeholder="Variant B title" value={state.titleB} onChange={(e) => onChange({ titleB: e.target.value })} />
      )}
      <input className="w-full rounded border p-2 text-sm dark:bg-slate-950" placeholder="Channel name" value={state.channel} onChange={(e) => onChange({ channel: e.target.value })} />
      <div className="grid grid-cols-2 gap-2">
        <input className="rounded border p-2 text-sm dark:bg-slate-950" placeholder="Duration" value={state.duration} onChange={(e) => onChange({ duration: e.target.value })} />
        <input className="rounded border p-2 text-sm dark:bg-slate-950" placeholder="Views" value={state.views} onChange={(e) => onChange({ views: e.target.value })} />
      </div>
      <input className="w-full rounded border p-2 text-sm dark:bg-slate-950" placeholder="Upload age" value={state.uploadAge} onChange={(e) => onChange({ uploadAge: e.target.value })} />
      <div className="flex flex-wrap gap-3 text-sm">
        <label><input type="checkbox" checked={state.showViewsAge} onChange={(e) => onChange({ showViewsAge: e.target.checked })} /> Show views+age</label>
        <label><input type="checkbox" checked={state.showVerified} onChange={(e) => onChange({ showVerified: e.target.checked })} /> Verified badge</label>
        <label><input type="checkbox" checked={state.compareMode} onChange={(e) => onChange({ compareMode: e.target.checked })} /> Compare mode</label>
      </div>
    </section>
  );
}
