export type ThemeMode = "light" | "dark";
export type DevicePreset = "mobile" | "tablet" | "desktop" | "tv";
export type SurfacePreset = "home" | "suggested" | "search" | "endscreen" | "channel";
export type AvatarPreset =
  | "older_black_women_55plus"
  | "romance_bingers"
  | "mafia_romance_general";

export interface AppState {
  title: string;
  channel: string;
  duration: string;
  views: string;
  uploadAge: string;
  showViewsAge: boolean;
  showVerified: boolean;
  theme: ThemeMode;
  device: DevicePreset;
  surface: SurfacePreset;
  avatarPreset: AvatarPreset;
  compareMode: boolean;
  titleB: string;
  thumbnailDataUrl?: string;
  thumbnailDataUrlB?: string;
  overlays: {
    smallSize: boolean;
    blur: boolean;
    safeArea: boolean;
    grayscale: boolean;
  };
}

export interface FeedItem {
  id: string;
  title: string;
  channel: string;
  duration: string;
  views: string;
  age: string;
  thumbLabel: string;
  isUser?: boolean;
}

export interface ExportRecord {
  name: string;
  timestamp: string;
}
