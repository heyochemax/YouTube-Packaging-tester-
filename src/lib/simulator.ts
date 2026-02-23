import { AvatarPreset, DevicePreset, FeedItem } from "./types";

export const deviceDimensions: Record<DevicePreset, { width: number; height: number; label: string }> = {
  mobile: { width: 390, height: 844, label: "Mobile" },
  tablet: { width: 820, height: 1180, label: "Tablet" },
  desktop: { width: 1440, height: 900, label: "Desktop" },
  tv: { width: 1920, height: 1080, label: "TV" }
};

const themes = [
  "MY WIFE",
  "PREGNANT",
  "HE CHOSE HER",
  "FAMILY NAME",
  "PUBLIC LOYALTY",
  "SECOND CHANCE",
  "REDEMPTION",
  "HIDDEN HEIR"
];

const hooks = [
  "When a protector picks love over power",
  "She walked away, then he defended her in public",
  "Betrayal in front of both families",
  "Legacy vs loyalty — the choice that changed everything",
  "The apology she never expected",
  "Pregnancy reveal at the family table",
  "He chose her, now everyone is watching",
  "A promise that turned into a war"
];

const channels = [
  "Urban Heart Stories",
  "Legacy Romance Vault",
  "Mafia Love Files",
  "Protective Love Channel",
  "Drama Circle Nights"
];

const durations = ["14:22", "29:18", "43:51", "1:12:08", "18:49", "32:15"];
const views = ["24K", "81K", "140K", "9.3K", "510K", "1.2M"];
const ages = ["2 days ago", "1 week ago", "3 weeks ago", "1 month ago", "5 days ago"];

export function generateAvatarFeed(preset: AvatarPreset, userCard: Omit<FeedItem, "id">): FeedItem[] {
  const items: FeedItem[] = [];

  for (let i = 0; i < 30; i += 1) {
    const tone = themes[i % themes.length];
    let duration = durations[i % durations.length];
    if (preset === "older_black_women_55plus" && i % 2 === 0) {
      duration = ["58:04", "1:25:33", "47:20"][i % 3];
    }

    items.push({
      id: `comp-${preset}-${i}`,
      title: `${hooks[i % hooks.length]} — ${tone}`,
      channel: channels[i % channels.length],
      duration,
      views: views[i % views.length],
      age: ages[i % ages.length],
      thumbLabel: tone
    });
  }

  const positions = [0, 3, 8, 14];
  positions.forEach((position, idx) => {
    items.splice(position, 0, {
      ...userCard,
      id: `user-${idx}`,
      isUser: true
    });
  });

  return items.slice(0, 30);
}

export async function sha256(dataUrl: string): Promise<string> {
  const bytes = new TextEncoder().encode(dataUrl);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
