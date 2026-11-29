# CHRONO-CHUTE: 1926 / 2026 — Project Knowledge Base & Antigravity Handoff

> **Purpose:** Complete design, narrative, puzzle, audio, and technical specification for **CHRONO-CHUTE: 1926 / 2026**, a mobile-first time-travel point-and-click comedy adventure inspired by LucasArts' *Day of the Tentacle* (1993). Use this document alongside `src/` and the compiled single-file bundle `chrono_chute.html` as the primary context source for continuing development in **Antigravity**.

---

## 1. Project Vision & Inspiration

### Core Inspiration: *Day of the Tentacle* (1993)
* **Genre:** Graphic point-and-click comedy adventure.
* **Signature Mechanics Adopted:**
  * **Cross-Era Cause-and-Effect:** Actions taken in the Past (1926) immediately reshape the environment in the Present (2026) via reactive layer-swapping (`syncVisuals()`).
  * **Temporal Item Trading:** Inventory items are "flushed" between eras via the **Chrono-Chute** (represented in the mobile HUD by dragging an item onto the other character's portrait—or tapping to select, then tapping the other portrait).
  * **Parallel Puzzle Branches:** Players can switch freely between Barnaby (1926) and Vera (2026) at any time; getting stuck in one era naturally encourages switching to the other.
  * **Inventory Crafting & Comedy Banter:** Combining cross-era items directly in the pockets tray and chatting through branching 3-choice comedy dialogue trees.
  * **Visual & Comedic Style:** *Chuck Jones* / *Looney Tunes*-inspired skewed cartoon architecture, bold flat colors, thick dark ink outlines (`#171024`), slapstick animations, and witty context-aware failure lines.

### Scope: Full 30-Minute Mobile Formula
While *Day of the Tentacle* takes ~5–6 hours (60–80 puzzle steps across 25+ rooms), **CHRONO-CHUTE** delivers a crisp, zero-filler **30-minute mobile playthrough**:

| Parameter | Full 30-Min Target | Current Build (`src/` → `chrono_chute.html`) |
| :--- | :--- | :--- |
| **Eras / Playable Characters** | 2 Eras (1926 & 2026) | 2 Eras (1926 Barnaby & 2026 Vera) — **Complete** |
| **Rooms per Era** | 3–4 Rooms per era | 4 Rooms per era (8 rooms total) — **Complete** |
| **Items & Crafting** | ~10–25 items + crafting | 23 items in `ITEMS` + 4 inventory combination recipes — **Complete** |
| **Puzzle Branches** | 4 interconnected chains | 4 full parallel cross-era branches (4 Time-Stabilizer parts) — **Complete** |
| **Interactive NPCs** | 3–4 quirky NPCs | 4 NPCs with branching 3-choice comedy dialogue trees — **Complete** |
| **Presentation & Audio** | Intro, finale, music, SFX | Title splash, 4-panel voiced intro + 3-panel voiced finale cutscenes (MP3), adaptive Web Audio music & SFX, plus staged NPC/`say()` MP3 voice bank (`audio/voice_manifest.json`) — **Complete** |
| **Controls & Mobile UX** | Touch-first & desktop polish | Drag-and-drop + tap fallback, portrait camera panning + mini-indicator, two-tap typewriter speech + directional off-screen tails, Chrono-Chute flush visual, and long-press / right-click Quick-Look — **Complete** |
| **Architecture** | Modular source + portable bundle | Modular `src/` + zero-dependency `build.mjs` → single-file `chrono_chute.html` |

---

## 2. Story, Tone & Cast

### Premise
During an overconfident test run in 2026 Edison Labs, eccentric inventor **Barnaby** steps into an uncalibrated time pod and short-circuits himself a century backward into **1926**, blowing **4 quantum parts** off the **Time-Stabilizer** on impact. Back in **2026**, his lab partner **Vera** discovers the **Chrono-Chute** still links both eras across the exact same building. By flushing tools through time, combining cross-era parts, charming eccentric locals, and exploiting 100-year causal chains, Barnaby and Vera must collect all **4 Stabilizer components** and fire the rescue beam.

### Cast (2 Playable + 4 Interactive NPCs)
1. **Barnaby (1926 — Playable):** Enthusiastic, scatterbrained vintage inventor with brass goggles, suspenders, and a red bow tie. Warm sepia/amber palette (`#d97706`, `#fbbf24`, `#fef3c7`).
2. **Vera (2026 — Playable):** Sharp, sarcastic modern tech-scientist with neon-pink spiky hair, cyan headphones, and a lab coat. Twilight neon-purple/cyan palette (`#1e1b4b`, `#6d28d9`, `#22d3ee`, `#ec4899`).
3. **Hoot-O-Matic (`owl_1926` — 1926 Workshop NPC):** Barnaby's brass clockwork owl automaton. Delivers workshop/attic gossip and state-aware hints with mechanical hoots (`HOOT-CLANK!`, `HOOT-WHIRR!`).
4. **HootOS 9000 (`owl_2026` — 2026 Cyber-Lab NPC):** A snarky holographic AI descendant of the 1926 owl. Roasts Barnaby's engineering and guides Vera toward the Cyber-Lab and Solar Deck (`BEEP-HOOT!`).
5. **Granny Sprocket (`npc_granny` — 1926 Observatory NPC):** Eccentric 1926 landlady, comet hunter, and guardian of the jammed Lens Cabinet. Responds to flattery about her celestial math to reveal the secret cabinet-opening trick (`grannyTipKnown = true`).
6. **Sol-Bot 99 (`npc_solbot` — 2026 Solar Deck NPC):** Overly theatrical, theater-major-programmed solar security drone running on 0.0001% power. Explains the century-long solar beam requirement and can pop open the powered Solar Containment Vault via dialogue (`vaultOpen = true`).

---

## 3. World Map & Room Hotspots (Full 8-Room Edition)

All 8 scenes are rendered inside a single `16:9` vector SVG stage (`viewBox="0 0 1000 562.5"`). Each era tracks its own active room (`worldState.room`), 2D character position (`worldState.charX`, `worldState.charY`), and facing direction (`worldState.charFacing`). Vertical depth `y` is clamped to `[432, 522]` and dynamically scales the articulated character rig from `0.85×` (back) to `1.06×` (front) via `getCharScale(y)`.

### Era 1: 1926 (Barnaby)

#### Room 1A: `1926-courtyard` (`#room-1926-courtyard` • `1926 • COURTYARD`)
| Hotspot ID | Initial Label | Walk `(X, Y)` | Role / Interactions |
| :--- | :--- | :---: | :--- |
| `water_pump` | Rusted Water Pump | `(145, 494)` | Fixed with `wrench` (`pumpFixed`); requires Boiler Room `waterOn` pressure and `acornPlanted` before tapping grows the tree (`treeGrown = true`). |
| `crate_juice` | Wooden Crate | `(235, 498)` | Holds `grape_juice` pickup (`juiceTaken`). |
| `dirt_patch` | Soft Dirt Patch | `(365, 504)` | Receives `mega_acorn` (`acornPlanted`); swaps visuals from dirt → sprout → watered sapling. |
| `wall_brick_1926` | Loose Wall Brick | `(505, 468)` | Receives `spiked_juice` to stash for 100 years (`juiceHidden`). Refuses plain `grape_juice` without consuming it. |
| `shed_locker` | Padlocked Shed Locker | `(645, 472)` | Melted with `vinegar` (`shedUnlocked`) → grants `copper_coil`. |
| `door_to_workshop` | → Workshop | `(845, 470)` | Transitions to `1926-workshop` (spawns at `x=140, y=480`, facing `1`). |

#### Room 1B: `1926-workshop` (`#room-1926-workshop` • `1926 • WORKSHOP`)
| Hotspot ID | Initial Label | Walk `(X, Y)` | Role / Interactions |
| :--- | :--- | :---: | :--- |
| `door_to_yard_1926` | ← Yard | `(125, 472)` | Transitions to `1926-courtyard` (spawns at `x=810, y=480`, facing `-1`). |
| `door_to_observatory` | ↑ Observatory | `(210, 466)` | Attic ladder leading to `1926-observatory` (spawns at `x=140, y=480`, facing `1`). |
| `door_to_basement` | ↓ Boiler Room | `(655, 476)` | Timber cellar trapdoor leading down to `1926-basement` (spawns at `x=140, y=480`, facing `1`). |
| `drafting_table` | Drafting Table & Blueprint | `(455, 496)` | Receives refilled `marker` (`blueprintDrawn`) → then receives `seal` (`blueprintApproved`). Refuses `dry_marker` without consuming it. |
| `owl_1926` | Hoot-O-Matic Owl | `(650, 468)` | Opens `#dialogue-sheet` (`DIALOGUE_TREES.owl_1926`); ejects `punch_card` (`cardTaken`) via `eject_punch_card`. |
| `brass_safe` | Heavy Brass Safe | `(790, 476)` | Unlocks on tap once `safeComboKnown` is `true` (`3-8-1`) → sets `safeUnlocked`, grants `seal`. |

#### Room 1C: `1926-observatory` (`#room-1926-observatory` • `1926 • OBSERVATORY`)
| Hotspot ID | Initial Label | Walk `(X, Y)` | Role / Interactions |
| :--- | :--- | :---: | :--- |
| `door_to_workshop_from_obs` | ← Workshop | `(125, 474)` | Climbs back down to `1926-workshop` (spawns at `x=210, y=480`, facing `1`). |
| `npc_granny` | Granny Sprocket | `(310, 476)` | Opens `#dialogue-sheet` (`DIALOGUE_TREES.npc_granny`); flattering her sets `grannyTipKnown = true`. |
| `lens_cabinet` | Jammed Lens Cabinet | `(475, 472)` | Tap once `grannyTipKnown` is `true` to open (`cabinetOpen`); tap again to collect `polished_lens` (`lensTaken`). |
| `brass_telescope` | Brass Telescope | `(680, 482)` | Receives crafted `solar_mirror` (`mirrorMounted`); tap again once `skylightClean` is `true` to aim through skylight (`mirrorAligned = true`). |
| `attic_skylight` | Attic Skylight | `(790, 466)` | Caked in 1926 chimney soot (`#skylight-soot`) until scrubbed with `sky_squeegee` (`skylightClean = true`, `#skylight-sparkle`); passes sunbeam when `mirrorAligned` is `true`. |

#### Room 1D: `1926-basement` (`#room-1926-basement` • `1926 • BOILER ROOM`)
| Hotspot ID | Initial Label | Walk `(X, Y)` | Role / Interactions |
| :--- | :--- | :---: | :--- |
| `door_to_workshop_from_base` | ↑ Workshop | `(125, 474)` | Climbs cellar stairs up to `1926-workshop` (spawns at `x=655, y=480`, facing `-1`). |
| `coal_bin_1926` | Coal Bin | `(275, 492)` | Holds `coal_chunk` pickup (`coalTaken`). |
| `basement_boiler` | Cold Iron Boiler | `(465, 480)` | Ignites with crafted `turbo_coal` (`boilerLit = true`), causally thawing the 2026 Sub-Lab `cryo_pipe`. Refuses plain `coal_chunk` without consuming it. |
| `water_main_valve` | Jammed Water Main | `(655, 476)` | Receives `valve_wheel` (`waterOn = true`), pressurizing the 1926 Courtyard `water_pump`. Refuses `wrench` without consuming it. |
| `cellar_crock` | Wild Yeast Crock | `(790, 486)` | Holds Granny's `yeast_starter` pickup (`yeastTaken`). |
| `cellar_ink_shelf` | Draftsman's Ink Shelf | `(870, 476)` | Holds `crimson_ink` pickup (`inkTaken`). |

---

### Era 2: 2026 (Vera)

#### Room 2A: `2026-courtyard` (`#room-2026-courtyard` • `2026 • COURTYARD`)
| Hotspot ID | Initial Label | Walk `(X, Y)` | Role / Interactions |
| :--- | :--- | :---: | :--- |
| `pickup_acorn` | Mega-Acorn | `(110, 494)` | Pickup item near fence (`mega_acorn`, `acornTaken`). |
| `pickup_wrench` | Titanium Wrench | `(175, 494)` | Pickup item on toolbench (`wrench`, `wrenchTaken`). |
| `tree_zone_2026` | Empty Dirt Patch | `(365, 502)` | Causal mirror of `dirt_patch` (empty → withered twig → giant oak). Tap when `treeGrown` is `true` to grab `battery`. |
| `wall_brick_2026` | Loose Wall Brick | `(505, 468)` | Causal mirror of `wall_brick_1926`. Glows green when `juiceHidden` is `true`; tap to collect `vinegar`. |
| `stabilizer` | Time-Stabilizer | `(650, 476)` | Finale machine with **4 LED slots** (`led-battery`, `led-coil`, `led-prism`, `led-crystal`), **4 physical installed-component slot icons** (`icon-slot-battery`, `icon-slot-coil`, `icon-slot-prism`, `icon-slot-crystal`), and `#stab-ready-glow` when `4/4` are installed. Tap when `4/4` to trigger finale. |
| `door_to_cyberlab` | → Cyber-Lab | `(845, 470)` | Transitions to `2026-cyberlab` (spawns at `x=140, y=480`, facing `1`). |

#### Room 2B: `2026-cyberlab` (`#room-2026-cyberlab` • `2026 • CYBER-LAB`)
| Hotspot ID | Initial Label | Walk `(X, Y)` | Role / Interactions |
| :--- | :--- | :---: | :--- |
| `door_to_yard_2026` | ← Yard | `(125, 472)` | Transitions to `2026-courtyard` (spawns at `x=810, y=480`, facing `-1`). |
| `door_to_rooftop` | ↑ Solar Deck | `(210, 466)` | Hover-lift up to `2026-rooftop` (spawns at `x=140, y=480`, facing `1`). |
| `door_to_sublab` | ↓ Sub-Lab | `(605, 476)` | Glowing neon floor hatch down to `2026-sublab` (spawns at `x=140, y=480`, facing `1`). |
| `museum_plaque` | Museum Plaque | `(285, 468)` | Corrupted (`ERR: CARD #7`) until `archiveRestored` is `true`; once restored, reading reveals combo `3-8-1` (`safeComboKnown = true`). |
| `cyber_console` | Lab Console | `(450, 488)` | Holds `dry_marker` pickup (`Dried-Out Marker`, `dryMarkerTaken`). |
| `owl_2026` | HootOS 9000 AI | `(585, 468)` | Opens `#dialogue-sheet` (`DIALOGUE_TREES.owl_2026`). |
| `laser_chamber` | Laser Containment Chamber | `(770, 478)` | Gains retroactive **RED BUTTON** when `blueprintApproved` is `true`. Tap to retract shield (`chamberOpen`), tap again to collect `flux_prism`. |

#### Room 2C: `2026-rooftop` (`#room-2026-rooftop` • `2026 • SOLAR DECK`)
| Hotspot ID | Initial Label | Walk `(X, Y)` | Role / Interactions |
| :--- | :--- | :---: | :--- |
| `door_to_cyberlab_from_roof` | ← Cyber-Lab | `(125, 474)` | Drops back down to `2026-cyberlab` (spawns at `x=210, y=480`, facing `1`). |
| `rooftop_crate` | Tool Crate | `(275, 490)` | Holds `lens_frame` pickup (`Titanium Mirror Frame`, `frameTaken`). |
| `npc_solbot` | Sol-Bot 99 | `(445, 476)` | Opens `#dialogue-sheet` (`DIALOGUE_TREES.npc_solbot`); can pop open the powered vault via `pop_vault_open`. |
| `solar_dish` | Solar Collector Dish | `(635, 474)` | Causal mirror of `brass_telescope` / `attic_skylight`; blazes with a 100-year sunbeam (`#solar-beam-fx`) when `mirrorAligned` is `true`. |
| `solar_vault` | Solar Containment Vault | `(815, 478)` | Powered when `mirrorAligned` is `true`; tap (or ask Sol-Bot 99) to open (`vaultOpen`), tap again to collect `chronon_crystal` (`crystalTaken`). |

#### Room 2D: `2026-sublab` (`#room-2026-sublab` • `2026 • SUB-LAB`)
| Hotspot ID | Initial Label | Walk `(X, Y)` | Role / Interactions |
| :--- | :--- | :---: | :--- |
| `door_to_cyberlab_from_sub` | ↑ Cyber-Lab | `(125, 474)` | Glowing neon lift bulkhead up to `2026-cyberlab` (spawns at `x=605, y=480`, facing `-1`). |
| `supply_rack_2026` | Thermal Supply Rack | `(275, 488)` | Holds `heat_pack` pickup (`Pocket Plasma Heater`, `heatPackTaken`). |
| `cryo_pipe` | Frozen Cryo-Pipe | `(470, 480)` | Causal mirror of `basement_boiler`; thaws once `boilerLit` is `true`, letting Vera collect `valve_wheel` (`valveWheelTaken`). |
| `sublab_broom_rack` | Maintenance Rack | `(655, 482)` | Holds `sky_squeegee` pickup (`Telescopic Nano-Squeegee`, `squeegeeTaken`). |
| `archive_server` | Archive Server Rack | `(825, 478)` | Flashing `ERR: CARD #7`; accepts `punch_card` (`archiveRestored = true`, `safeComboKnown = true`) to restore combo `3-8-1`. |

---

## 4. Complete Item Registry (23 Items) & Crafting

### All 23 Items (`ITEMS` in `src/js/data-items.js`)
| Item ID | Display Name | Origin | Destination / Use |
| :--- | :--- | :--- | :--- |
| `mega_acorn` | Mega-Acorn | 2026 Courtyard (`pickup_acorn`) | Flush to 1926 → Plant in `dirt_patch` |
| `wrench` | Titanium Wrench | 2026 Courtyard (`pickup_wrench`) | Flush to 1926 → Fix `water_pump` |
| `coal_chunk` | Coal Briquette | 1926 Boiler Room (`coal_bin_1926`) | Same era as `heat_pack` → Combine into `turbo_coal` |
| `heat_pack` | Pocket Plasma Heater | 2026 Sub-Lab (`supply_rack_2026`) | Same era as `coal_chunk` → Combine into `turbo_coal` |
| `turbo_coal` | Quantum Firestarter | Crafted in either era's inventory | Flush to 1926 → Ignite `basement_boiler` |
| `valve_wheel` | Chrome Valve Wheel | 2026 Sub-Lab (`cryo_pipe` once thawed) | Flush to 1926 → Attach to `water_main_valve` |
| `battery` | Quantum Battery | 2026 Courtyard (`tree_zone_2026` ledge) | Install in `stabilizer` (**Part 1/4**) |
| `grape_juice` | Grape Juice | 1926 Courtyard (`crate_juice`) | Same era as `yeast_starter` → Combine into `spiked_juice` |
| `yeast_starter` | Wild Yeast Starter | 1926 Boiler Room (`cellar_crock`) | Same era as `grape_juice` → Combine into `spiked_juice` |
| `spiked_juice` | Turbo-Ferment Juice | Crafted in either era's inventory | Flush to 1926 → Hide in `wall_brick_1926` |
| `vinegar` | Super-Vinegar | 2026 Courtyard (`wall_brick_2026`) | Flush to 1926 → Melt `shed_locker` padlock |
| `copper_coil` | Copper Coil | 1926 Courtyard (`shed_locker`) | Flush to 2026 → Install in `stabilizer` (**Part 2/4**) |
| `punch_card` | Archive Punch-Card #7 | 1926 Workshop (`owl_1926` `eject_punch_card`) | Flush to 2026 → Slot into `archive_server` |
| `dry_marker` | Dried-Out Marker | 2026 Cyber-Lab (`cyber_console`) | Same era as `crimson_ink` → Combine into `marker` |
| `crimson_ink` | Patent Crimson Ink | 1926 Boiler Room (`cellar_ink_shelf`) | Same era as `dry_marker` → Combine into `marker` |
| `marker` | Neon Red Marker | Crafted in either era's inventory | Flush to 1926 → Draw button on `drafting_table` |
| `seal` | Architect's Seal | 1926 Workshop (`brass_safe`) | Stamp `drafting_table` after drawing button |
| `flux_prism` | Flux Prism | 2026 Cyber-Lab (`laser_chamber`) | Install in `stabilizer` (**Part 3/4**) |
| `lens_frame` | Titanium Mirror Frame | 2026 Solar Deck (`rooftop_crate`) | Same era as `polished_lens` → Combine into `solar_mirror` |
| `polished_lens` | Antique Convex Lens | 1926 Observatory (`lens_cabinet`) | Same era as `lens_frame` → Combine into `solar_mirror` |
| `solar_mirror` | Precision Solar Mirror | Crafted in either era's inventory | Flush to 1926 → Mount on `brass_telescope` |
| `sky_squeegee` | Telescopic Nano-Squeegee | 2026 Sub-Lab (`sublab_broom_rack`) | Flush to 1926 → Scrub `attic_skylight` |
| `chronon_crystal` | Chronon Crystal | 2026 Solar Deck (`solar_vault`) | Install in `stabilizer` (**Part 4/4**) |

### Inventory Combination System (`COMBINE_RECIPES` in `src/js/inventory.js`)
Players can combine compatible items in the **same era's** inventory tray either by **dragging one slot onto the other** (green `.drop-hover` highlight + `"Combine ..."` tooltip) or via **tap-to-select + tap-second-item**:
1. `coal_chunk` + `heat_pack` → `turbo_coal` (`firestarterCrafted = true`)
2. `grape_juice` + `yeast_starter` → `spiked_juice` (`juiceSpiked = true`)
3. `dry_marker` + `crimson_ink` → `marker` (`markerRefilled = true`)
4. `polished_lens` + `lens_frame` → `solar_mirror` (`mirrorCrafted = true`)
* Combining incompatible items plays `SoundFX.error()` and speaks a randomized witty failure line without consuming items.

---

## 5. Puzzle Dependency Chart & Causal State Machine

### 4-Branch Puzzle Dependency Graph
```text
[BRANCH 1: BOILER / CRYO-PIPE / GIANT OAK TREE -> QUANTUM BATTERY (Part 1/4)]
  (2026 Yard) Pickup Mega-Acorn ──► Flush to 1926 ──► Plant in Dirt Patch (acornPlanted)
  (2026 Yard) Pickup Wrench     ──► Flush to 1926 ──► Fix Water Pump (pumpFixed)
  (1926 Boiler Room) Pickup Coal Briquette (coalTaken) ─────────┐
  (2026 Sub-Lab)     Pickup Pocket Plasma Heater (heatPackTaken)┴──► Combine -> Quantum Firestarter (firestarterCrafted)
                                                                            │
                                                      Flush to 1926 ──► Ignite Boiler (boilerLit)
                                                                            ▼
                                          [CAUSAL SWAP] 2026 Sub-Lab Cryo-Pipe thaws!
                                                                            │
                                                  Collect Chrome Valve Wheel (valveWheelTaken)
                                                                            │
                                          Flush to 1926 ──► Water Main Valve (waterOn = true)
                                                                            │
                                          Tap Pressurized Water Pump ◄──────┘
                                                               │
                                                        (treeGrown = true)
                                                               ▼
                                        [CAUSAL SWAP] Giant Oak appears in 2026 Yard
                                                               │
                                                   Tap Tree to climb to ledge
                                                               ▼
                                                     Collect Quantum Battery ───────────────────┐
                                                                                                │
[BRANCH 2: WILD YEAST & TIME-CAPSULE AGING -> COPPER COIL (Part 2/4)]                          │
  (1926 Yard)        Pickup Grape Juice (juiceTaken) ──────────┐                                │
  (1926 Boiler Room) Pickup Wild Yeast Starter (yeastTaken) ───┴──► Combine -> Turbo-Ferment    │
                                                                    Juice (juiceSpiked)         │
                                                                            │                   │
                                                   Hide in Loose Brick (juiceHidden)            │
                                                                            │                   │
                                        [CAUSAL SWAP] Brick glows green in 2026 Yard            │
                                                                            │                   │
                                                   Collect 100-Yr Super-Vinegar ──► Flush 1926  │
                                                                            │                   │
                                                  Pour on Shed Locker (shedUnlocked)            │
                                                                            │                   │
                                                     Collect Copper Coil ──► Flush to 2026 ─────┤
                                                                                                │
[BRANCH 3: ARCHIVE CARD + REFILLED MARKER + RETROACTIVE BLUEPRINT -> FLUX PRISM (Part 3/4)]     │
  (1926 Workshop)    Hoot-O-Matic ejects Archive Punch-Card #7 (cardTaken)                      │
                                          │                                                     │
                     Flush to 2026 ──► Sub-Lab Archive Server (archiveRestored, safeComboKnown) │
                                          ▼                                                     │
                            [CAUSAL SWAP] Cyber-Lab Plaque shows combo 3-8-1                    │
  (2026 Lab)         Pickup Dried-Out Marker (dryMarkerTaken) ──┐                               │
  (1926 Boiler Room) Pickup Patent Crimson Ink (inkTaken) ──────┴──► Combine -> Refilled Marker │
                                                                    (markerRefilled)            │
  (1926 Workshop)    Use Marker on Blueprint (blueprintDrawn)                                   │
  (1926 Workshop)    Tap Brass Safe (safeUnlocked) ──► Get Architect's Seal                     │
                                                               │                                │
                               Stamp Blueprint with Seal ◄─────┘                                │
                                          │                                                     │
                               (blueprintApproved = true)                                       │
                                          ▼                                                     │
                 [CAUSAL SWAP] Giant RED BUTTON appears in 2026 Cyber-Lab                       │
                                          │                                                     │
                          Tap Chamber (chamberOpen) ──► Tap again                               │
                                          ▼                                                     │
                                  Collect Flux Prism ───────────────────────────────────────────┤
                                                                                                │
[BRANCH 4: SKYLIGHT SQUEEGEE + 100-YEAR SOLAR BEAM -> CHRONON CRYSTAL (Part 4/4)]               │
  (2026 Roof) Pickup Titanium Mirror Frame (frameTaken)                                         │
  (1926 Obs)  Chat w/ Granny Sprocket & flatter astronomy (grannyTipKnown)                      │
                                          │                                                     │
                      Tap Jammed Lens Cabinet (cabinetOpen) ──► Tap again                       │
                                          ▼                                                     │
                      Collect Antique Convex Lens (lensTaken)                                   │
                                          │                                                     │
         Flush lens OR frame so both share one era's pockets ──► Combine                        │
                                          ▼                                                     │
                      Precision Solar Mirror (mirrorCrafted)                                    │
                                          │ (flush to 1926 if crafted in 2026)                  │
  (1926 Obs)     Mount on Brass Telescope (mirrorMounted)                                       │
  (2026 Sub-Lab) Pickup Telescopic Nano-Squeegee (squeegeeTaken) ──► Flush to 1926              │
  (1926 Obs)     Scrub soot-caked Attic Skylight (skylightClean) ──► Tap Telescope to aim       │
                                          ▼                                                     │
                               (mirrorAligned = true)                                           │
                                          ▼                                                     │
            [CAUSAL SWAP] Blazing 100-Yr Solar Beam powers 2026 Solar Deck                      │
                                          │                                                     │
           Tap Powered Solar Vault (or ask Sol-Bot 99) (vaultOpen) ──► Tap again                │
                                          ▼                                                     │
                               Collect Chronon Crystal ─────────────────────────────────────────┤
                                                                                                ▼
[FINALE: RESCUE BARNABY]
  Install Battery + Copper Coil + Flux Prism + Chronon Crystal into 2026 Time-Stabilizer (4/4 Green LEDs)
                                          │
                                Tap Time-Stabilizer
                                          ▼
                     VICTORY! Barnaby warps safely into 2026!
```

### Reactive State Schema (`createInitialState()` in `src/js/state.js`)
```javascript
worldState = {
  activeEra: '2026',                         // '1926' | '2026'
  room: {
    '1926': 'courtyard',                     // 'courtyard' | 'workshop' | 'observatory' | 'basement'
    '2026': 'courtyard'                      // 'courtyard' | 'cyberlab' | 'rooftop' | 'sublab'
  },
  charX: { '1926': 460, '2026': 460 },
  charY: { '1926': 488, '2026': 488 },       // 2D depth coordinate [432..522]
  charFacing: { '1926': 1, '2026': 1 },      // 1 (right) | -1 (left)
  mode: 'use',                               // 'use' | 'look'
  peekOn: false,
  selectedItem: null,
  startTime: Date.now(),
  eraSwitches: 0,
  roomVisits: 1,
  won: false,
  inventories: { '1926': [], '2026': [] },
  flags: {
    // Branch 1: Giant Oak Tree + Boiler/Cryo-Pipe -> Quantum Battery
    acornTaken: false, wrenchTaken: false, acornPlanted: false,
    pumpFixed: false, treeGrown: false, batteryTaken: false,
    coalTaken: false, heatPackTaken: false, firestarterCrafted: false,
    boilerLit: false, valveWheelTaken: false, waterOn: false,

    // Branch 2: Wild Yeast + 100-Year Vinegar -> Heavy Copper Coil
    juiceTaken: false, yeastTaken: false, juiceSpiked: false,
    juiceHidden: false, vinegarTaken: false, shedUnlocked: false,

    // Branch 3: Archive Card + Refilled Marker + Blueprint + Safe -> Flux Prism
    dryMarkerTaken: false, inkTaken: false, markerRefilled: false,
    cardTaken: false, archiveRestored: false, safeComboKnown: false,
    safeUnlocked: false, blueprintDrawn: false, blueprintApproved: false,
    chamberOpen: false, prismTaken: false,

    // Branch 4: Skylight Squeegee + 100-Year Solar Beam -> Chronon Crystal
    frameTaken: false, grannyTipKnown: false, cabinetOpen: false,
    lensTaken: false, mirrorCrafted: false, squeegeeTaken: false,
    skylightClean: false, mirrorMounted: false, mirrorAligned: false,
    vaultOpen: false, crystalTaken: false,

    // Finale: Time-Stabilizer (4 Parts)
    batteryInstalled: false, coilInstalled: false,
    prismInstalled: false, crystalInstalled: false
  }
};
```
* Upon victory, `triggerFinale()` records `worldState.finishElapsedSec` so `#victory-modal` preserves the exact completion time even if the player replays the finale cutscene.

---

## 6. Dialogue Trees, Voiced Cutscenes & Adaptive Audio

### Branching 3-Choice Comedy Dialogue System (`#dialogue-sheet`, `src/js/dialogue.js`)
Tapping any of the 4 NPCs opens a slide-up bottom sheet (`#dialogue-sheet`) styled per era (`era-1926` amber vs `era-2026` cyan) with typewriter reply text and up to 3 numbered choice buttons (single column on mobile, 3-column grid at `min-width: 720px`):
* `DIALOGUE_TREES.owl_1926` (`HOOT-O-MATIC (1926)`): Safe/blueprint/Boiler Room clues, `eject_punch_card` node (`onEnter` sets `cardTaken = true` + grants `punch_card`), future owl lore, Granny Sprocket flattery hint, pep talk.
* `DIALOGUE_TREES.owl_2026` (`HOOTOS 9000 (2026)`): Roasts Barnaby, Sub-Lab hatch & Archive Server / Cryo-Pipe clues, dried-out marker refill & Solar Deck / soot-caked Attic Skylight briefing, all 4 inventory combine tips, live `X/4` Stabilizer + Archive/Cryo diagnostic.
* `DIALOGUE_TREES.npc_granny` (`GRANNY SPROCKET (1926)`): Rent banter (referencing her Boiler Room Wild Yeast Crock), telescope/soot-caked skylight lore, and `secret_unlocked` (`onEnter` sets `grannyTipKnown = true` + plays `SoundFX.pickup()`).
* `DIALOGUE_TREES.npc_solbot` (`SOL-BOT 99 (2026)`): Solar opera comedy (including 1926 chimney soot jokes), vault power & crate clues, and `pop_vault_open` (`onEnter` sets `vaultOpen = true` + plays `SoundFX.beamCharge()` + spawns burst FX).

### Title Splash & Animated Voiced Cutscenes (Intro + Finale, `src/js/intro.js`)
* **Title Splash (`#title-screen`):** Diagonal split 1926/2026 comic-book card with character busts, `PLAY` (`#btn-title-play`) to launch the cutscene, and `SKIP INTRO` (`#btn-title-skip`) to jump straight to gameplay.
* **Unified `CUTSCENES` Controller (`#intro-cutscene`, `#intro-svg`):** Tap-anywhere (or `Space`/`Enter`/`ArrowRight`, `Escape` to skip) comic panels driving both cutscenes:
  * **Intro Cutscene (`CUTSCENES.intro`, 4 panels, `#intro-panel-0`–`#intro-panel-3`):**
    1. *1. The Overconfident Test Run* (`audio/intro_panel1.mp3`)
    2. *2. Short-Circuit Across Time!* (`audio/intro_panel2.mp3`)
    3. *3. Crash Landing in 1926!* (`audio/intro_panel3.mp3`)
    4. *4. Team Up Across 100 Years!* (`audio/intro_panel4.mp3`)
  * **Finale Cutscene (`CUTSCENES.finale`, 3 panels, `#finale-panel-0`–`#finale-panel-2`):**
    1. *1. Century Rescue Beam!* (`audio/finale_panel1.mp3`)
    2. *2. Safe Return (Mostly)!* (`audio/finale_panel2.mp3`)
    3. *3. What Could Go Wrong?!* (`audio/finale_panel3.mp3`)
  * `triggerFinale()` plays the warp/burst transition and launches `startFinaleCutscene()`, transitioning into `showVictoryModal()` on completion; `#victory-modal` provides both `PLAY AGAIN!` (`#btn-play-again`) and `REPLAY FINALE 🎬` (`#btn-replay-finale`).
* **Playback & Cue Sync:** Preloads MP3s from `./audio/` (falling back to GitHub raw URL `https://raw.githubusercontent.com/LeoQuindos/chronochute/main/audio/` on `file://`), decodes via Web Audio API (`SoundFX.playBuffer()`) with `HTMLAudioElement` and synthesized `voiceBlip` fallback when offline/muted, and reveals comic speech bubbles on exact timestamps (`bubbleCues`).
* **Staged Full-Game MP3 Voice Bank (`audio/voice_manifest.json`):** 701 pre-generated MP3 voice clips (74 files in `audio/npc/`, 627 files in `audio/say/`) are staged on disk with hash-to-path mappings in `audio/voice_manifest.json`; live in-game speech bubbles and `#dialogue-sheet` currently synthesize procedural `SoundFX.gibberishSyllable` until wired.

### Adaptive Procedural Web Audio Engine (`SoundFX` in `src/js/audio.js`)
* **Adaptive Era Music Loop:** Shared 116 BPM, 8-bar progression (`Cmaj7 - A7 - Dm7 - G7 - Em7 - A7 - Dm7 - G7`) running two synchronized era buses through a `DynamicsCompressor` and `warpFilter` lowpass:
  * **1926 Layer (`era1926Bus`):** Swung stride bass, off-beat ragtime piano/banjo chords, syncopated ragtime lead, and subtle clockwork tick.
  * **2026 Layer (`era2026Bus`):** Driving 8th-note filtered sawtooth bass, warm twilight pad, bell synth arp, electronic kick, and hi-hat tick.
  * **Dynamic Mixing:** Smoothly crossfades on `SoundFX.setEra()`, dips `warpFilter` to `850Hz` during time warps, adjusts room tone (`16000Hz` outdoors, `9500Hz` indoor upper rooms, `6200Hz` underground `basement` / `sublab`), and auto-ducks (`duckMusic()`) during dialogue, voiced cutscene panels, and banners. Toggleable independently via `#btn-music` (🎵) and master mute `#btn-mute` (🔊/🔇).
* **Procedural SFX Suite:** `uiClick`, `footstep(era, room)` (grass/gravel vs heavy stone cellar `basement` thud vs hollow `sublab` grate tap vs wooden floorboards vs metallic cyber deck), `gibberishSyllable(speaker, ...)` (formant-filtered typewriter syllables for Barnaby, Vera, Granny, Hoot-O-Matic, HootOS 9000, Sol-Bot 99), `voiceBlip`, `pickup`, `combine`, `mirrorAlign`, `beamCharge`, `chuteFlush`, `warp`, `door(era)`, `safeUnlock`, `stampThud`, `sketch`, `laserRetract`, `clang`, `splash`, `fizz`, `timelineAltered`, `error`, and `victory`.

---

## 7. Modular Architecture & Build Workflow

Source files live in a clean modular `src/` tree and compile into the portable single-file `chrono_chute.html` via a zero-dependency Node.js bundler (`build.mjs`).

### Project Directory Layout
```text
chrono-chute/
├── package.json                                  # "type": "module", scripts: { "build": "node build.mjs" }
├── build.mjs                                     # Zero-dep bundler (fs, path, vm) + JS syntax check
├── chrono_chute.html                             # Compiled standalone single-file output (do not hand-edit)
├── chrono_chute_knowledge_base_antigravity_handoff.md
├── audio/
│   ├── intro_panel1.mp3                          # Voiced intro panel 1
│   ├── intro_panel2.mp3                          # Voiced intro panel 2
│   ├── intro_panel3.mp3                          # Voiced intro panel 3
│   ├── intro_panel4.mp3                          # Voiced intro panel 4
│   ├── finale_panel1.mp3                         # Voiced finale panel 1
│   ├── finale_panel2.mp3                         # Voiced finale panel 2
│   ├── finale_panel3.mp3                         # Voiced finale panel 3
│   ├── voice_manifest.json                       # 701 hash -> MP3 path mappings for staged NPC & say() clips
│   ├── npc/                                      # 74 pre-generated NPC MP3 voice clips
│   └── say/                                      # 627 pre-generated Barnaby & Vera MP3 voice clips
└── src/
    ├── template.html                             # HTML shell, #victory-modal (#btn-replay-finale), #title-screen, #intro-cutscene (4 intro + 3 finale SVG panels), {{PLACEHOLDER}} tokens
    ├── styles/
    │   ├── main.css                              # Core layout, HUD, rigs, animations, dialogue, intro/finale
    │   ├── chute-fx.css                          # Chrono-Chute flush swirl & arrival pulse FX
    │   └── cam-speech.css                        # Portrait camera mini-indicator, two-tap speech & directional tails, Quick-Look ring/pop FX
    ├── svg/
    │   ├── defs.svg                              # Shared SVG <defs> gradients, filters, patterns
    │   ├── rooms-1926.svg                        # 1926 Courtyard, Workshop, Observatory, Boiler Room layers
    │   ├── rooms-2026.svg                        # 2026 Courtyard, Cyber-Lab, Rooftop Solar Deck, Sub-Lab layers
    │   └── characters.svg                        # #character-layer, #rescued-barnaby, #stage-fx-layer
    └── js/
        ├── audio.js                              # Section 1: SoundFX synthesizer & adaptive era music
        ├── data-items.js                         # Section 2: 23-item ITEMS registry
        ├── state.js                              # Sections 3–4: worldState, dom refs, syncVisuals, renderInventory, renderPeekTags
        ├── speech-camera.js                      # Section 5: typewriter speech, say, directional tails, bursts, mobile camera, walkTo, enterRoom, switchEra
        ├── dialogue.js                           # Section 5B: dialogueState, DIALOGUE_TREES, #dialogue-sheet controller
        ├── inventory.js                          # Sections 6–6B: addItem, removeItem, flushItemAcrossTime, COMBINE_RECIPES
        ├── puzzles.js                            # Sections 7–8: handleLook, handleInteract, handleUseItem, finale, giveHint
        ├── controls.js                           # Sections 9–10: pointer drag/drop, stage pan, long-press & right-click Quick-Look, HUD controls (incl. #btn-replay-finale), pocket slider
        └── intro.js                              # Section 11: Title splash, unified CUTSCENES controller (intro & finale), startNewGame, boot
```

### Build Commands
```bash
npm run build
# or directly:
node build.mjs
```
`build.mjs` uses only built-in Node.js modules (`fs`, `path`, `vm`), inlines all CSS, SVG, and JS files in exact order into `src/template.html`, validates the combined JavaScript with `new vm.Script(...)` to catch syntax errors before writing, and emits `chrono_chute.html`.

---

## 8. Mobile-First UX & Polish Features

### Core Controls & HUD
* **Compact Top HUD + Bottom Pockets Dock (`#inventory-dock`):** Replaces the classic 9-verb SCUMM bar with era portrait switchers (also Chrono-Chute drop zones), `#location-pill`, `🖐️ USE` / `👀 LOOK` toggle, Hotspot Peek (`🔍`), Context Hint (`❓`), Music (`🎵`), Mute (`🔊`/`🔇`), Reset (`↺`), and a custom horizontal pocket scroll slider (`#inventory-scroll-bar`).
* **Unified Pointer Drag-and-Drop:** Dragging an inventory slot > 10px spawns `#drag-ghost` and `#drag-tooltip`, hit-testing `.hotspot`, `[data-drop-era]`, and `.inv-slot` via `document.elementFromPoint(x, y)`. Includes automatic edge-panning (`updateDragEdgePan`) when dragging near screen edges on portrait mobile viewports, plus tap-to-select/tap-to-combine fallback.
* **Mobile Portrait Camera (`mobile-cam-active`):** On viewports `<= 900px` narrower than `16:9`, smoothly pans the SVG `viewBox` to follow the active character while also supporting horizontal touch-drag panning across the room.

### Implemented UX & Control Polish Features
1. **Chrono-Chute Flush Visual (`src/styles/chute-fx.css`, `src/js/inventory.js`):**
   * Flushing an item across time launches a `.chute-vortex-orb` containing the item's SVG along an arc into the target era portrait button.
   * On arrival, a `.chute-arrival-ripple` bursts on the portrait while `.chute-arrived` and `.badge-pop` animate the receiving portrait and `.inv-badge` (with `prefers-reduced-motion` fallback).
2. **Portrait-Mode Room Mini-Indicator (`src/styles/cam-speech.css`, `src/js/speech-camera.js`):**
   * While `mobile-cam-active` is enabled, `#cam-mini-hud` displays `#cam-edge-left` / `#cam-edge-right` pan chevrons (`±45% viewW`) when off-screen room remains, plus `#cam-mini-bar` showing the `#cam-mini-viewport` thumb and era-colored `#cam-mini-char` position dot within the `1000`-unit room width.
3. **Two-Tap Typewriter Speech & Off-Screen Directional Tails (`src/styles/cam-speech.css`, `src/js/speech-camera.js`):**
   * Tapping while `#speech-bubble` is `.is-typing` immediately completes and reveals the full text (stopping the talking rig animation) and suppresses the underlying stage click; `#speech-bubble.is-complete` shows a pulsing `▼` indicator, and a second tap dismisses cleanly (without affecting `#dialogue-sheet`).
   * `positionSpeechBubble()` centers the bubble and applies `.tail-left` / `.tail-right` directional pointers whenever the speaking character or owl is off-screen in portrait camera mode.
4. **Quick-Look Controls — Long-Press (Mobile) & Right-Click (Desktop) (`src/js/controls.js`, `src/styles/cam-speech.css`):**
   * Holding any `.hotspot` for `460ms` (`LONG_PRESS_MS`, with `<10px` movement) displays an era-colored `.look-hold-ring` after `95ms`, fires `triggerQuickLook()` (`SoundFX.uiClick(1.18)`, `.quick-look-pop` `👀` badge, `handleLook(hotspotId)`), cancels active stage pan, suppresses the trailing click & mobile `contextmenu`, and optionally triggers `navigator.vibrate(18)`.
   * On desktop, right-clicking any `.hotspot` (`contextmenu`) prevents the default browser menu and calls `triggerQuickLook()` directly—letting players inspect anything without toggling `#btn-mode` or consuming a selected inventory item.
5. **3-Panel Voiced Finale Cutscene & Replay (`src/js/intro.js`, `src/js/puzzles.js`, `src/template.html`):**
   * Winning triggers an animated 3-panel comic epilogue with MP3 voiceover before `#victory-modal`, which includes a `REPLAY FINALE 🎬` (`#btn-replay-finale`) button.

---

## 9. Development Roadmap

### Completed Milestones
* [x] **Modular Source Architecture & Single-File Bundler:** Extracted `chrono_chute.html` into `src/` (template, CSS, SVG layers, 9 JS modules) with zero-dependency `build.mjs` (`npm run build`) and `vm.Script` syntax verification.
* [x] **Full 8-Room / 4-Branch / 23-Item / 4-Recipe Expansion:** Added 1926 Boiler Room (`1926-basement`) and 2026 Sub-Lab (`2026-sublab`), interlocked cross-era dependencies (`turbo_coal` Boiler → Cryo-Pipe `valve_wheel` → Water Main, Wild Yeast `spiked_juice`, Archive Punch-Card #7 + Patent Crimson Ink refilled marker, and Telescopic Nano-Squeegee skylight cleaning), 4 combination recipes, and underground room audio/footsteps.
* [x] **Branching 3-Choice Comedy Dialogue Tree System:** Implemented `#dialogue-sheet` with rich branching trees for `Hoot-O-Matic`, `HootOS 9000`, `Granny Sprocket`, and `Sol-Bot 99`.
* [x] **2D Depth Movement & Perspective Scaling:** Upgraded walking to `(x, y)` with `getCharScale(y)` perspective scaling (`0.85×`–`1.06×`) and articulated cel-shaded idle/walk/talk/use character rigs.
* [x] **Title Screen, 4-Panel Voiced Intro & 3-Panel Voiced Finale Cutscenes:** Added comic-book splash screen (`#title-screen`) and unified `CUTSCENES` controller (`#intro-cutscene`) synced with MP3 voiceovers (`audio/intro_panel1..4.mp3` & `audio/finale_panel1..3.mp3`), Web Audio fallback, and `#btn-replay-finale` on `#victory-modal`.
* [x] **Adaptive Procedural Web Audio Music & Formant Speech:** Built 116 BPM ragtime (1926) ↔ synthwave (2026) adaptive music engine with room/warp filtering, ducking, and per-character gibberish syllable synthesis.
* [x] **UX Polish Pass:** Added Chrono-Chute flush swirl & arrival pulse badge, portrait-mode room mini-indicator (edge chevrons + mini position bar), and two-tap typewriter speech skip/dismiss.
* [x] **Quick-Look Controls (Mobile Long-Press + Desktop Right-Click):** Added `460ms` hold-ring Quick-Look for touch devices and `contextmenu` Quick-Look for desktop without toggling `#btn-mode`.
* [x] **Off-Screen Speech Bubble Directional Tails & Stabilizer Component Slot Icons:** Added `.tail-left`/`.tail-right` speech positioning in portrait camera mode and physical `icon-slot-*` visuals + `#stab-ready-glow` on the Time-Stabilizer.

### Upcoming / Unbuilt Milestones
* [ ] **Wire Full In-Game Voice Acting (`audio/voice_manifest.json`):** Connect the 701 pre-generated MP3 voice files (`audio/npc/` + `audio/say/`) into `say()` and `#dialogue-sheet` with procedural `gibberishSyllable` fallback when offline or muted.
* [ ] **Auto-Save & Resume (`localStorage`) + Reset Confirmation:** Persist `worldState` on every state change with a "Continue" option on `#title-screen` and a confirmation prompt before wiping progress on `#btn-reset`.
* [ ] **Progressive Web App (PWA) Packaging:** Add `manifest.json`, app icons, landscape/portrait install polish, and an offline Service Worker (caching `chrono_chute.html`, `audio/intro_panel*.mp3`, `audio/finale_panel*.mp3`, and staged voice assets).
* [ ] **Polygon Walk-Boxes & Obstacle Pathfinding:** Upgrade rectangular `(x, y)` clamping to per-room walk polygons with waypoint/A* routing around furniture.
* [ ] **Desktop Keyboard Shortcuts & Accessibility:** Add keyboard bindings (e.g., `Tab` era switch, `Space`/`P` hotspot peek, `L` Look/Use, `H` hint, `M` mute, `1`–`3` dialogue choices) and ARIA live-region announcements for speech lines.
* [ ] **2-Tier Room-Aware Hints & Clue Notebook:** Upgrade `giveHint()` to prioritize the active branch/era with a gentle nudge on tap 1 and explicit step on tap 2, plus a pocket clue/progress log.

---

## 10. Guidelines & Conventions for Antigravity AI Agents

When editing or extending this project in Antigravity, follow these rules:
1. **Edit `src/`, Never Hand-Edit `chrono_chute.html`:** Make all code, style, and SVG edits inside `src/**` and run `npm run build` (`node build.mjs`) to regenerate `chrono_chute.html`.
2. **Preserve the Visual Language:** All SVG art must use skewed/tilted cartoon geometry (avoid rigid right-angle rectangles), bold flat fills, and thick dark ink strokes (`stroke="#171024"`, `stroke-width="3.5"` to `5`).
3. **Maintain Era Color Separation:**
   * **1926:** Warm amber, sepia, rust orange, olive green, parchment cream.
   * **2026:** Deep indigo, twilight violet, slate, neon cyan (`#22d3ee`), hot magenta (`#ec4899`).
4. **Always Wire Causal Updates Through `syncVisuals()`:** Never mutate SVG DOM visibility directly inside interaction handlers; update `worldState.flags` and let `syncVisuals()` act as the single source of truth.
5. **Mobile Touch Ergonomics First:** Every interactive hotspot must include a generous invisible `<rect fill="transparent">` hit area (minimum `60x60` SVG units) and explicit `data-walk-x` / `data-walk-y` attributes so thumbs never miss targets on small phone screens.
6. **Testing Checklist After Any Puzzle Edit:**
   * Run `node build.mjs` and confirm zero syntax errors.
   * Verify every puzzle step is reachable and cannot soft-lock (e.g., never consume a reusable item prematurely, and ensure cross-era safety checks in `giveHint()` cover all Stabilizer parts).
   * Verify `giveHint()` reflects any new puzzle branches in logical order.
   * Verify Hotspot Peek (`🔍`) labels update dynamically as props change state.
