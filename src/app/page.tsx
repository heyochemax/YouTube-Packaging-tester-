"use client";

import { useEffect, useMemo, useState } from "react";
import html2canvas from "html2canvas";
import AvatarFeed from "@/components/AvatarFeed";
import ExportPanel from "@/components/ExportPanel";
import PreviewFrame from "@/components/PreviewFrame";
import SurfaceRenderer from "@/components/SurfaceRenderer";
import Uploader from "@/components/Uploader";
import { generateAvatarFeed, sha256 } from "@/lib/simulator";
import { AppState, ExportRecord, SurfacePreset } from "@/lib/types";

const STORAGE_KEY = "yt_packaging_sim_state";
const defaultState: AppState = {
  title: "He chose her in front of everyone — a loyalty test",
  titleB: "Public loyalty or family pressure?",
  channel: "Packaging Test Studio",
  duration: "18:42",
  views: "24K",
  uploadAge: "2 days ago",
  showViewsAge: true,
  showVerified: false,
  theme: "dark",
  device: "mobile",
  surface: "home",
  avatarPreset: "older_black_women_55plus",
  compareMode: false,
  overlays: {
    smallSize: false,
    blur: false,
    safeArea: false,
    grayscale: false
  }
};

const surfaces: SurfacePreset[] = ["home", "suggested", "search", "endscreen", "channel"];

export default function Home() {
  const [state, setState] = useState<AppState>(defaultState);
  const [records, setRecords] = useState<ExportRecord[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setState((prev) => ({ ...prev, ...JSON.parse(saved) as AppState }));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const userCard = useMemo(
    () => ({
      title: state.title,
      channel: state.channel || "Your channel",
      duration: state.duration || "12:34",
      views: state.views || "0",
      age: state.uploadAge || "just now",
      thumbLabel: "YOUR VIDEO"
    }),
    [state]
  );

  const items = useMemo(() => generateAvatarFeed(state.avatarPreset, userCard), [state.avatarPreset, userCard]);

  const handleImage = (file: File, variant: "A" | "B") => {
    const reader = new FileReader();
    reader.onload = () => {
      setState((prev) => ({ ...prev, [variant === "A" ? "thumbnailDataUrl" : "thumbnailDataUrlB"]: String(reader.result) }));
    };
    reader.readAsDataURL(file);
  };

  const exportPng = async () => {
    const node = document.getElementById("capture-root");
    if (!node) return;
    const canvas = await html2canvas(node, { backgroundColor: null, useCORS: true, scale: 2 });
    const link = document.createElement("a");
    const name = `${state.device}-${state.surface}-${new Date().toISOString()}.png`;
    link.download = name;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setRecords((prev) => [{ name, timestamp: new Date().toISOString() }, ...prev]);
  };

  const exportJson = async () => {
    const report = {
      title: state.title,
      channel: state.channel,
      duration: state.duration,
      theme: state.theme,
      devicePreset: state.device,
      surfacePreset: state.surface,
      thumbnailHash: state.thumbnailDataUrl ? await sha256(state.thumbnailDataUrl) : null,
      thumbnailDataLength: state.thumbnailDataUrl?.length ?? 0,
      exportsGenerated: records
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const name = `packaging-report-${new Date().toISOString()}.json`;
    link.download = name;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
    setRecords((prev) => [{ name, timestamp: new Date().toISOString() }, ...prev]);
  };

  return (
    <main className={`${state.theme === "dark" ? "dark bg-shell-dark text-slate-100" : "bg-shell-light text-slate-900"} min-h-screen p-4 md:p-6`}>
      <div className="mx-auto grid max-w-[1600px] gap-4 lg:grid-cols-[360px_1fr]">
        <div className="space-y-4">
          <h1 className="text-2xl font-bold">YouTube-like Packaging Simulator</h1>
          <Uploader state={state} onChange={(partial) => setState((p) => ({ ...p, ...partial }))} onImage={handleImage} onImageB={state.compareMode} />
          <section className="space-y-2 rounded-2xl border bg-white/80 p-4 dark:bg-slate-900/80">
            <h2 className="text-lg font-semibold">Presets & Overlays</h2>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <select className="rounded border p-2 dark:bg-slate-950" value={state.device} onChange={(e) => setState((p) => ({ ...p, device: e.target.value as AppState["device"] }))}>
                <option value="mobile">Mobile</option><option value="tablet">Tablet</option><option value="desktop">Desktop</option><option value="tv">TV</option>
              </select>
              <select className="rounded border p-2 dark:bg-slate-950" value={state.theme} onChange={(e) => setState((p) => ({ ...p, theme: e.target.value as AppState["theme"] }))}>
                <option value="light">Light</option><option value="dark">Dark</option>
              </select>
              <select className="col-span-2 rounded border p-2 dark:bg-slate-950" value={state.avatarPreset} onChange={(e) => setState((p) => ({ ...p, avatarPreset: e.target.value as AppState["avatarPreset"] }))}>
                <option value="older_black_women_55plus">Older Black American Women (55+)</option>
                <option value="romance_bingers">Romance Drama Bingers (18-34)</option>
                <option value="mafia_romance_general">General Mafia Romance Viewers</option>
              </select>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <label><input type="checkbox" checked={state.overlays.smallSize} onChange={(e) => setState((p) => ({ ...p, overlays: { ...p.overlays, smallSize: e.target.checked } }))} /> Small-size test</label>
              <label><input type="checkbox" checked={state.overlays.blur} onChange={(e) => setState((p) => ({ ...p, overlays: { ...p.overlays, blur: e.target.checked } }))} /> Blur test</label>
              <label><input type="checkbox" checked={state.overlays.safeArea} onChange={(e) => setState((p) => ({ ...p, overlays: { ...p.overlays, safeArea: e.target.checked } }))} /> Safe area</label>
              <label><input type="checkbox" checked={state.overlays.grayscale} onChange={(e) => setState((p) => ({ ...p, overlays: { ...p.overlays, grayscale: e.target.checked } }))} /> Grayscale</label>
            </div>
          </section>
          <ExportPanel onExportPng={exportPng} onExportJson={exportJson} records={records} />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {surfaces.map((s) => (
              <button key={s} onClick={() => setState((p) => ({ ...p, surface: s }))} className={`rounded-full px-3 py-1.5 text-sm transition ${state.surface === s ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900" : "border"}`}>
                {s}
              </button>
            ))}
          </div>

          <PreviewFrame device={state.device} theme={state.theme} thumb={state.thumbnailDataUrl} overlays={{ smallSize: state.overlays.smallSize, safeArea: state.overlays.safeArea }} captureId="capture-root">
            <SurfaceRenderer surface={state.surface} state={state} items={items} thumb={state.thumbnailDataUrl} />
          </PreviewFrame>

          {state.compareMode && (
            <PreviewFrame device={state.device} theme={state.theme} thumb={state.thumbnailDataUrlB} overlays={{ smallSize: state.overlays.smallSize, safeArea: state.overlays.safeArea }} captureId="capture-root-b">
              <SurfaceRenderer surface={state.surface} state={{ ...state, title: state.titleB }} items={items.map((i) => (i.isUser ? { ...i, title: state.titleB } : i))} thumb={state.thumbnailDataUrlB} />
            </PreviewFrame>
          )}

          <AvatarFeed
            preset={state.avatarPreset}
            items={items}
            thumb={state.thumbnailDataUrl}
            showViewsAge={state.showViewsAge}
            showVerified={state.showVerified}
            blur={state.overlays.blur}
            grayscale={state.overlays.grayscale}
          />
        </div>
      </div>
    </main>
  );
}
