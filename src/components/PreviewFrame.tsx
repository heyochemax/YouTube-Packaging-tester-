"use client";

import { ReactNode } from "react";
import { DevicePreset } from "@/lib/types";
import { deviceDimensions } from "@/lib/simulator";

export default function PreviewFrame({
  device,
  theme,
  thumb,
  overlays,
  children,
  captureId
}: {
  device: DevicePreset;
  theme: "light" | "dark";
  thumb?: string;
  overlays: {
    smallSize: boolean;
    safeArea: boolean;
  };
  children: ReactNode;
  captureId: string;
}) {
  const dims = deviceDimensions[device];
  const maxW = 980;
  const scale = Math.min(maxW / dims.width, 1);

  return (
    <div className="space-y-2">
      <div className="text-sm font-medium">{dims.label} · {dims.width}×{dims.height}</div>
      <div className="overflow-auto rounded-2xl border bg-black/10 p-4">
        <div
          id={captureId}
          className={`${theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"} origin-top-left rounded-2xl p-4 shadow-2xl`}
          style={{ width: dims.width, height: dims.height, transform: `scale(${scale})` }}
        >
          {overlays.smallSize && thumb && (
            <div className="mb-3 flex items-end gap-3 rounded-xl border p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb} alt="10 percent" className="w-[10%] rounded object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb} alt="20 percent" className="w-[20%] rounded object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb} alt="normal" className="w-[36%] rounded object-cover" />
            </div>
          )}

          {thumb && overlays.safeArea && (
            <div className="relative mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb} alt="safe area check" className="aspect-video w-full rounded-xl object-cover" />
              <div className="pointer-events-none absolute inset-[12%] rounded border-2 border-emerald-400/80" />
            </div>
          )}

          {children}
        </div>
      </div>
    </div>
  );
}
