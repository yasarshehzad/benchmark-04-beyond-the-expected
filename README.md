# Benchmark 04 — Beyond the Expected

**DeepSeek 1214 Autonomous Creative Studio · fourth generation of MARGINE, CALA LUME and AUBE**

Three fictional projects rebuilt from research, prototypes, rendered media and blind critique — then compared interactively against V1, V2 and V3 with the evidence, failures and limits included.

**Live showcase:** https://yasarshehzad.github.io/benchmark-04-beyond-the-expected/

## The three V4 works

| # | Work | What it is | Open |
|---|---|---|---|
| 01 | **MARGINE — The Tide Table** | An architectural website built around a working 1:50 sectional maquette of Casa Anfora you flood with a brass tide gauge; four field plates, four paper dossiers, eight hand-drafted SVG plans/sections, material specimens. | [`margine/`](margine/) |
| 02 | **CALA LUME — The island that breathes** | A living Mediterranean miniature in browser 3D: authored island terrain, harbour, boats, piazza, alley, belvedere, two enterable rooms, two original islanders with daily routines, Milo V4 with autonomous life and a walk mode, day–night cycle and procedural soundscape without music. | [`cala-lume/`](cala-lume/) |
| 03 | **AUBE — L’heure juste** | A 25-second launch film for MINUIT 01, where typography and lamp share one optical system: four lacquer sorts travel behind the amber lens, the ring rolls across an editorial page and AUBE is printed on paper. Includes three rendered prototypes, an interactive 3D viewer and original non-musical sound design. | [`aube/`](aube/) |

## Result, stated honestly

Two fresh blind critic sessions (C3, C4) scored shuffled neutral packs A–D on stills and contact sheets. They are same-model critics — comparative evidence, not owner acceptance.

| Project | V4 blind C3 / C4 | Mean | Target | Rank | Honest verdict |
|---|---|---:|---:|---|---|
| MARGINE | 93.0 / 88.5 | **90.75** | 90+ | C3 #1 · C4 #3 | Breakthrough maquette hero and art direction; one critic ranks it first, the other still prefers V3/V1; plates remain illustrative |
| CALA LUME | 89.5 / 89.0 | **89.25** | 93+ | #1 in both | Both critics pick V4 as the strongest world; still short of 93, residents are clay-like, scene geometry is heavy |
| AUBE | 82.5 / 89.5 | **86.0** | 90+ | #3 in both | Real conceptual reset and best type–product integration, but blind evidence still ranks V2 above V4 — target not met on visual evidence |

**Evidence audit:** two pilot critic sessions (C1, C2) were invalidated for scoring after a composite-pack crop defect was detected (16:9 film frames and portrait mobile captures cropped into 16:10 tiles). Packs were rebuilt with letterboxed native-aspect images and fresh sessions C3/C4 were run. Pilot outputs remain in the report for transparency. See [`reports/critics.html`](reports/critics.html).

## Inside this repository

- [`index.html`](index.html) — interactive V1–V4 comparison showcase, score matrix, evidence library, walkthroughs, links to reports.
- [`margine/`](margine/) — MARGINE V4 static site.
- [`cala-lume/`](cala-lume/) — CALA LUME V4 Three.js experience (36 GLB assets, 2 new procedural residents, Milo, interiors, Web Audio).
- [`aube/`](aube/) — AUBE V4 campaign page, film/video player, interactive MINUIT 01 viewer, `films/master/` 1080p masters, prototypes, WAV soundtrack.
- [`reports/`](reports/report.html) — production report, per-project dossiers, blind critics, usage & cost audit, preservation verification, playbook findings, evidence index.
- [`assets/`](assets/) — V4 captures, previous-version stills, breakdown sheets, and walkthrough recordings in `assets/videos/`.

## Quick start

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

All three V4 builds are self-contained static sites using relative paths and bundled fonts; no external APIs, trackers or paid services.

## Technical notes

- **MARGINE:** Blender 5.2.5 LTS Cycles **CPU** + OIDN (Metal path was unusable on the build machine: 597 s for a trivial probe vs 1.05 s CPU); 4 maquette states at 1440×900, 4 plates at 1280×800; inline SVG drawings; Bodoni Moda / Manrope / DM Mono.
- **CALA LUME:** Three.js r187 + Vite; 132 m procedural island; 36 loaded GLBs (64 placements, 34 curated environment assets + Milo + seagull); ~1.99 M scene triangles across 11,017 meshes; 8 Milo clips; procedural Web Audio. 0 console/page errors; 0 px overflow at 1440×900 and 390×844; 59–60 fps isolated headless desktop, 44 fps compact touch profile, 31 fps under concurrent load.
- **AUBE:** Three.js film studio with paused `renderAt(t)` timeline; 600 final frames at 1920×1080 / 24 fps rendered in 13.5 s and encoded H.264 + AAC; 528 prototype frames in 10.9 s; sound via pure Node DSP, final −16.5 LUFS / −0.7 dBFS peak; one canonical `createMinuit()` factory shared by prototypes, film and viewer.

## Limits

- Blind critics saw stills/contact sheets only; they could not test live motion, interaction feel, easing or sound. No human listened to the AUBE soundtrack in this session.
- MARGINE field plates are clean procedural renders but read as stylised architectural illustration next to the maquette.
- CALA LUME’s residents use procedural animation and circle-based collision; low-end mobile GPUs were not tested on physical hardware; interiors are cutaway stages rather than multi-room walkable buildings.
- AUBE’s glass uses physical-material transmission/attenuation rather than spectral transport: no true caustics.
- Post-critique fixes were applied (studio-fiction leaks removed in MARGINE; blocking foliage moved in CALA LUME; AUBE editorial roll path, base material and macro bloom refined and the film re-rendered). Scores are pre-fix evidence and were not re-run.
- The requested Micron Crucial X8 SSD was not mounted during the run; the workspace was created on the available external SanDisk volume. Details in [`reports/preservation.html`](reports/preservation.html).

## Credits & provenance

Producer, direction, code, renders and writing: DeepSeek V4.1 Flash 1214 (`opencode-go/deepseek-v4.1-flash`). Research leads R1–R3 and blind critics C1–C4 were separate pinned same-model child sessions; see [`reports/usage.html`](reports/usage.html). V3 environment GLBs were reused and re-dressed in CALA LUME V4. Original sound, 3D, SVG, type and code; no stock, image/video generators or paid APIs. Fonts: Bodoni Moda, Newsreader, Manrope, DM Mono (SIL OFL). MARGINE, CALA LUME, AUBE, MINUIT 01 and all people, projects and clients are fictional.

Benchmark 03 — https://yasarshehzad.github.io/benchmark-03-creative-studio-v3/ (unchanged)
Benchmark 02 — https://yasarshehzad.github.io/benchmark-02-creative-studio-v2/ (unchanged)
