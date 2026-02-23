"use client";

import { FeedItem } from "@/lib/types";

type Variant = "feed" | "suggested" | "search" | "tv";

function thumbBackground(label: string) {
  const colors = ["from-fuchsia-700 to-orange-400", "from-sky-700 to-cyan-400", "from-violet-700 to-pink-500"];
  return colors[label.length % colors.length];
}

export function GeneratedThumb({ label }: { label: string }) {
  return (
    <div className={`relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br ${thumbBackground(label)}`}>
      <div className="absolute -left-2 bottom-0 h-16 w-16 rounded-full bg-black/35" />
      <div className="absolute right-4 top-4 h-12 w-12 rounded-full bg-white/70" />
      <div className="absolute inset-x-3 bottom-3 rounded bg-black/70 px-2 py-1 text-center text-xs font-semibold text-white">
        {label}
      </div>
    </div>
  );
}

export default function VideoCard({
  item,
  variant,
  thumb,
  showViewsAge,
  showVerified,
  blur,
  grayscale
}: {
  item: FeedItem;
  variant: Variant;
  thumb?: string;
  showViewsAge: boolean;
  showVerified: boolean;
  blur: boolean;
  grayscale: boolean;
}) {
  const clamp = variant === "tv" ? "line-clamp-1" : "line-clamp-2";

  return (
    <div className={`group flex gap-3 ${variant === "search" ? "items-start" : ""}`}>
      <div className={`w-40 flex-none ${variant === "tv" ? "w-60" : ""}`}>
        <div className={`${blur ? "blur-[1.3px]" : ""} ${grayscale ? "grayscale" : ""}`}>
          {thumb && item.isUser ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumb} alt="Uploaded thumbnail" className="aspect-video w-full rounded-xl object-cover" />
          ) : (
            <GeneratedThumb label={item.thumbLabel} />
          )}
        </div>
        <div className="mt-1 text-right text-[10px] opacity-75">{item.duration}</div>
      </div>
      <div className="min-w-0 flex-1">
        <h4 className={`text-sm font-medium leading-5 ${clamp}`}>{item.title}</h4>
        <p className="mt-1 text-xs opacity-75">
          {item.channel} {showVerified && <span className="ml-1 inline-block rounded-full border px-1 text-[10px]">✓</span>}
        </p>
        {showViewsAge && <p className="text-xs opacity-70">{item.views} views · {item.age}</p>}
      </div>
      <div className="text-lg opacity-50">⋯</div>
    </div>
  );
}
