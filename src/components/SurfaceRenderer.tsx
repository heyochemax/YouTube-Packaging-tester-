"use client";

import { AppState, FeedItem, SurfacePreset } from "@/lib/types";
import VideoCard from "./VideoCard";

const surfaceLabels: Record<SurfacePreset, string> = {
  home: "Home feed",
  suggested: "Suggested / Up next",
  search: "Search results",
  endscreen: "End screen cards",
  channel: "Channel page grid"
};

export default function SurfaceRenderer({
  surface,
  state,
  items,
  thumb
}: {
  surface: SurfacePreset;
  state: AppState;
  items: FeedItem[];
  thumb?: string;
}) {
  const card = (item: FeedItem, variant: "feed" | "suggested" | "search" | "tv") => (
    <VideoCard
      key={item.id}
      item={item}
      variant={variant}
      thumb={thumb}
      showViewsAge={state.showViewsAge}
      showVerified={state.showVerified}
      blur={state.overlays.blur}
      grayscale={state.overlays.grayscale}
    />
  );

  return (
    <div className="space-y-3 transition-all duration-200 ease-out">
      <h3 className="text-sm font-semibold uppercase tracking-wider opacity-70">{surfaceLabels[surface]}</h3>
      {surface === "home" && <div className="space-y-4">{items.slice(0, 8).map((i) => card(i, state.device === "tv" ? "tv" : "feed"))}</div>}
      {surface === "suggested" && <div className="space-y-3">{items.slice(0, 10).map((i) => card(i, state.device === "tv" ? "tv" : "suggested"))}</div>}
      {surface === "search" && <div className="space-y-4">{items.slice(0, 7).map((i) => card(i, "search"))}</div>}
      {surface === "channel" && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {items.slice(0, 12).map((i) => (
            <div key={i.id} className="space-y-2">
              <VideoCard
                item={i}
                variant="feed"
                thumb={thumb}
                showViewsAge={state.showViewsAge}
                showVerified={state.showVerified}
                blur={state.overlays.blur}
                grayscale={state.overlays.grayscale}
              />
            </div>
          ))}
        </div>
      )}
      {surface === "endscreen" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {items.slice(0, 2).map((i) => (
              <div key={i.id} className="rounded-xl border p-2">{card(i, "feed")}</div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {items.slice(2, 6).map((i) => (
              <div key={i.id} className="rounded-xl border p-2">{card(i, "feed")}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
