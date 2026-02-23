"use client";

import VideoCard from "./VideoCard";
import { AvatarPreset, FeedItem } from "@/lib/types";

const labels: Record<AvatarPreset, string> = {
  older_black_women_55plus: "Older Black American Women (55+, TV-forward)",
  romance_bingers: "Romance Drama Bingers (18–34)",
  mafia_romance_general: "General Mafia Romance Viewers"
};

export default function AvatarFeed({
  preset,
  items,
  thumb,
  showViewsAge,
  showVerified,
  blur,
  grayscale
}: {
  preset: AvatarPreset;
  items: FeedItem[];
  thumb?: string;
  showViewsAge: boolean;
  showVerified: boolean;
  blur: boolean;
  grayscale: boolean;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wide opacity-70">Viewer Avatar Feed · {labels[preset]}</p>
      <div className="h-[560px] space-y-4 overflow-auto rounded-xl border p-3">
        {items.map((item) => (
          <VideoCard
            key={item.id}
            item={item}
            variant="feed"
            thumb={thumb}
            showViewsAge={showViewsAge}
            showVerified={showVerified}
            blur={blur}
            grayscale={grayscale}
          />
        ))}
      </div>
    </div>
  );
}
