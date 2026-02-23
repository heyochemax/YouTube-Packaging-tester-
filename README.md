# YouTube Packaging Simulator (YouTube-like Layout Simulator)

A client-only web app for evaluating thumbnail/title packaging across YouTube-like surfaces without copying proprietary brand assets.

## IP / safety stance

This project intentionally **does not** use:
- YouTube trademarks, logos, icons, screenshots, or proprietary fonts/assets.
- Claims of exact visual parity.

It uses an original neutral visual system and synthetic competitor cards to approximate practical packaging conditions.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## MVP implemented

- Upload panel with thumbnail, title, channel, duration, views, age, verified toggle.
- Device presets with exact internal frames:
  - Mobile `390x844`
  - Tablet `820x1180`
  - Desktop `1440x900`
  - TV `1920x1080`
- Surface tabs:
  - Home
  - Suggested
  - Search
  - End screen (2-card + 4-card)
  - Channel grid
- Light / Dark theme toggle.
- Truncation behavior via CSS line-clamp:
  - TV = 1 line
  - Other surfaces = 2 lines
- Reality checks overlays:
  - 10% and 20% size test beside normal
  - Blur test
  - Safe area overlay
  - Grayscale test
- Audience feed simulation with 30 generated items and insert positions `1, 4, 9, 15`.
- PNG export using `html2canvas`.
- JSON packaging report export with metadata + thumbnail SHA-256 + export log timestamps.
- Autosave state in `localStorage`.
- Compare mode A/B side-by-side preview.

## How device presets and truncation are implemented

- Device dimensions are defined in `src/lib/simulator.ts` and rendered inside `PreviewFrame` at exact pixel size, scaled visually to fit viewport.
- Truncation uses Tailwind `line-clamp-*` classes per card variant in `VideoCard`:
  - `tv` variant uses `line-clamp-1`
  - feed/suggested/search variants use `line-clamp-2`

## How avatar feeds are generated

- `generateAvatarFeed` in `src/lib/simulator.ts` creates 30 synthetic competitor cards.
- Tone is procedurally composed from niche-themed phrase pools (protection, loyalty, betrayal, redemption, pregnancy/legacy).
- Avatar A (`older_black_women_55plus`) skews longer durations to reflect TV/long-form behavior.
- The user’s uploaded video is inserted at scroll-depth positions `1, 4, 9, 15` for comparability.
- Thumbnail visuals are generated gradients/shapes/text blocks only (no copyrighted imagery).

## Notes

This simulator is for **decision support** (clickability and packaging clarity), not for exact platform cloning.
