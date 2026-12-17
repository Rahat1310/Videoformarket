# Study Abroad Consultant — Diploma in China

Editable 45-second vertical commercial built with React, TypeScript and Remotion. 1080 × 1920, 30 fps. English typography, custom Three.js models, staggered 3D glyph reveals, curved print surfaces, an original 118-BPM score and synchronized Foley.

The latest visual cut is `out/china-diploma-3d.mp4`. Bangla narration will be supplied later; word-level synchronization and translated English subtitle timing are pending that recording.

## Preview and export

```sh
npm install
npm run dev
```

Choose **Diploma-China-Full** in Studio. Individual chapters appear under **Diploma-Full-Scenes**.

On Windows, install a supported Node.js release (Node 22 LTS is recommended) and Git, open PowerShell, and run:

```powershell
git clone https://github.com/Rahat1310/Videoformarket.git
cd Videoformarket
npm install
npm run render
```

If you already cloned the project, run `git pull` inside the project folder before `npm install`. The finished video is `out/china-diploma-3d.mp4`. The render may take a while. To preview first, run `npm run dev` and open the address printed in the terminal. The render script uses Remotion's bundled FFmpeg on supported Windows x64, Linux, and macOS systems; it does not require a separate FFmpeg installation.

```sh
npm run render
```

This exports five bounded picture sections, joins them without picture re-encoding, and adds a continuous audio master from the same Remotion audio component. The result is `out/china-diploma-3d.mp4`, H.264 at CRF 16 with stereo AAC. `npm run render:prototype` exports the seven-second motion study. `npm run render:legacy` exports the earlier ten-second concept.

## Editable files

- Campaign facts, fees, college, contact and later narration path: `src/campaign/data/campaign.ts`.
- Main scene timing and audio tracks: `src/campaign/ChinaDiplomaAd.tsx`.
- Scene markup and animation: `src/campaign/scenes/`.
- Typography, color and motion utilities: `src/campaign/styles/` and `src/campaign/components/`.
- Custom 3D models, lighting and geometry: `src/campaign/three/ModelArt.tsx`.
- Transparent model animation passes and their frame-driven composition: `public/campaign/3d/` and `src/campaign/three/BakedArt.tsx`.
- Supporting vector artwork: `src/campaign/illustrations/`.
- Logo, real campus image, local campaign fonts and original audio: `public/campaign/`.
- Production contact sheet, full-resolution review frames and English posting caption: `design/full-production/`.

For the later recording, place the voiceover under `public/campaign/audio/` and set `campaign.voiceover` to its relative asset path. The main composition includes the narration track and reduces music/Foley gain when the path is set. Scene and caption timing must still be conformed to the actual recording.

## Current campaign values

Annual tuition after scholarship is 8,000 RMB, flat. The three-year scholarship is unconditional, as supplied by the client. Annual accommodation is 2,400 RMB, correcting the 1,800 RMB in the original offer. Other expenses are additional. WhatsApp: +880 1354-935958.

The original logo and campus photograph are used. No college logo or campus imagery is fabricated. Client claims and source provenance are recorded in `design/ART-DIRECTION.md`.

## Review and audio source

```sh
npm run lint
node scripts/render-full-previews.cjs
python3 scripts/extract-export-review.py
python3 scripts/make-full-contact-sheet.py
python3 scripts/check-full-video.py
```

To rebuild the original music and Foley stems:

```sh
python3 scripts/make-prototype-audio.py --full
```

Audio contains no third-party samples. Font license texts accompany the local font files. Reference videos stay in `Ref1` in the working project and are not included in the editable-source delivery archive.

## Editing the 3D artwork

The models are built from bevelled meshes, cylinders, lens rings and custom curves, with physical materials and a studio lighting rig. All animation is driven by Remotion frames. The final composition uses transparent PNG passes rendered from those models, including native 1080 × 1920 frames for the lens fly-through. No runtime WebGL is required to export the final cut.

After editing `ModelArt.tsx`, run `node scripts/bake-3d.cjs --force=store` to rebuild a specific pass (camera, store, data, interior, dorm, workstation or journey), followed by `npm run render`. Without `--force`, the bake script keeps existing complete passes. The **Editable-3D-Workshop** folder in Studio exposes the live models and lens flight for inspection.
