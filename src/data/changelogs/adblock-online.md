# Patch notes

All notable changes to AdBlock Island. The game is `index.html` plus a small `assets/cc0/` folder, and the version shown on the title card (bottom right) matches the latest entry here.

Format: [Semantic Versioning](https://semver.org/). Dates are YYYY-MM-DD. Every release since the first build is listed below, newest first.

> **v0.11.x branch note.** The game is one static `index.html` plus runtime CC0 files in `assets/cc0/`. Online room-code co-op and the Vercel/Redis/Blob room service from v0.1.0–v0.10.0 were removed in v0.11.0 and parked for now; their entries stay below as history.

## Still pending

This is a **beta**. The list below is deliberately not in the build yet. It stays at the top of the patch notes until each line is either shipped or honestly dropped.

### Achievements

Medals cover waves 1/3/5/7/9/10, each class, local co-op, the Algorithm boss, spending, cleanup, the wave 11/15/20/25/30 milestones and the two Christmas event medals (Winter Warmth, Cozy Christmas), with a gallery and unlock toasts in the pause screen. Still pending:

- Dated unlock history, locked silhouettes, progress bars, and a "new" dot until you have looked at it.
- Achievements for ten kindness notes, a full run without being knocked out, and other non-wave milestones.
- Account-wide achievements. Today they live in `localStorage` and vanish when site data is cleared.

### Finds & items

Waves now hand out 10 island finds with rarity, counts, first-found wave/date and three drop-only cosmetics you can equip. Still pending:

- Usable finds that change a run: one-use lures, placeable turrets, a kettle you can set down for the locals.
- Set bonuses and a reason to keep extra copies once every upgrade is maxed.
- Trading and gifting between players. That needs accounts and a server first.

### Online multiplayer (parked)

All online co-op code, the room desk and the Vercel deployment were removed in v0.11.0. If it returns, it still needs:

- **Online play & servers.** Host-authoritative sync, lag handling, room codes and a backend that is not slow.
- **Accounts and cross-device saves.** Sign-in, cloud saves and conflict handling. Progress belongs to one browser's `localStorage`.
- **Moderated chat.** Server-side filtering, reporting, mute/block, rate limits, and a human process behind it.
- **Parties, quests, trading, anti-cheat and live ops.** See v0.10.0 and earlier entries for the full wish list.

### Global scoreboard limits

The optional Supabase scoreboard is a friendly board, not anti-cheat: best waves are reported by the browser and can be forged; server rules only keep entries validated, one per browser, and max-only.

Until then, the honest description is: a single-player and local same-keyboard co-op cozy wave RPG, in beta.

## v0.11.4 — Victory fanfare (2026-12-20)

A small sound pass for the victory screens.

### Victory sound
- **Wave victory fanfare:** the full-screen **Wave N cleared!** banner now opens with a proper ~2.4-second celebratory synth fanfare (rising C-major arpeggio into a held chord with a soft sparkle) instead of the generic modal click and a gem pickup chime.
- **Built-in fanfare restored:** `victory` no longer plays the `sfx80/spell_fire_02.ogg` fire-spell sample; the existing Web Audio fanfare now plays for wave victories, the Algorithm boss kill and the island-restored screen, and still respects the SFX volume slider and mute. The wave-clear reward chime still plays as the wave ends.
- **Tests:** `victory.mjs` now checks that the victory banner triggers the `victory` fanfare and that it uses the synth cue rather than a recorded sample.

---

## v0.11.3 — Painted main-menu beach (2026-12-20)

A small main-menu visual fix on top of v0.11.2. Everything from the summer-village map, CC0 scenery and recorded audio stays.

### Main menu
- **Painted beach backdrop:** the title screen now sits on *Beach background* by quantumelle (OpenGameArt, CC0 1.0) — a warm palm, sea and sand painting — instead of the hand-drawn Canvas scenery. It fills the screen behind the title, class carousel, start card and footer on desktop and phones, and stays fixed while the page scrolls on small screens.
- **Lighter title canvas:** the title canvas is now only a transparent overlay for gentle sun glints and the Christmas-event snowflakes (or a still frame with reduced motion); it no longer draws its own island scene.
- **Title layout:** the tagline clears the class/start cards at laptop and desktop heights and the translucent cards/footer stay readable over the painting.

### Credits & tests
- Added `assets/cc0/title/beach_menu.jpg` (~178 KB) and its licence note; `CREDITS.md` credits quantumelle. Runtime assets total about 3.9 MB.
- `tests/assets.mjs` now also checks the menu backdrop file returns 200 and is applied as the title-screen background; version bumped to v0.11.3.

---

## v0.11.2 — Summer village, scenery & sound (2026-12-20)

A scenery, map and audio pass. The hand-drawn characters, title layout, lore and gameplay stay, while the island is rebuilt with CC0 scenery, particle FX and recorded audio. The game now ships an `assets/` folder next to `index.html`, so it is no longer a single self-contained file.

### New summer-village island map

- **Fully redesigned island:** irregular coastline with a western cove, an eastern dock peninsula, a central village plaza around `(1600, 1120)`, a pond in the east forest, a lookout terrace in the north, and a new path network from the south beach spawn through the village to the bench, dock/Mira and lookout.
- **New landmark coordinates:** spawn moves to the south beach, Mira's stall to the south-east shore path, the dock to the peninsula, the kindness bench to the plaza edge, and the lookout/tower north of the village. Everything that read the old coordinates (paths, seagull/NPC route, boss spawn, minimap, corruption clusters, decor) follows the new map.
- **Smooth terrain cleanup pass:** isolated single-tile terrain cells are smoothed so path/plaza/grass edges read cleanly.
- **Solid scenery collisions:** big trees, rocks and stone towers are real obstacles; world walkability, ad spawning and the minimap account for them, and all key landmarks/paths are validated as reachable from spawn.
- **Kenney Tower Defense (top-down) terrain:** 64×64 CC0 ground tiles with a per-cell autotile pass for grass/meadow, sand, dirt path, plaza/stone and lookout tiles. Ocean, shoreline foam and snow/Christmas overlays stay Canvas-drawn.
- **CC0 props:** 100+ trees, bushes, rocks, towers, stone platforms and campfires (animated flame sprites) scatter across the new island; the hand-drawn lighthouse, arcade, umbrellas, sign, lanterns, dock, stall, bench and kindness wall remain as landmarks in their new spots.

### Scenery FX & audio (CC0)

- **Visual FX sprites:** Kenney Particle Pack textures (slash, magic, smoke, sparks, stars, twirls, flames) drive new world-space FX for attacks, skills, dashes, crits, kills, cleanses and campfires, layered with the existing Canvas beams/rings/telegraphs. FX respect the particles/reduced-motion settings.
- **Recorded music + ambience:** *Feel Good Island Loop* (CC0) replaces the synthesized chord bed on a loop; *Beach Ocean Waves* (CC0) adds a looped surf ambience; the Web Audio synth stays as fallback and for the Christmas bell layer.
- **Recorded SFX:** Kenney Interface Sounds, Kenney RPG Audio and 80 CC0 RPG SFX supply clicks/select/confirm/error, blade swings, spell/beam/heal/cleanse sounds, coins, slimes, monster hurt/roar/death, footsteps/cloth/book sounds. Unmapped cues keep their synthesized fallbacks. Existing music/SFX sliders and mute control the recorded audio too.
- **Licensing:** all bundled third-party files are CC0 1.0 (no attribution required, credited in `CREDITS.md`); only runtime PNG/OGG files ship, no source/vector files. Runtime assets total about 3.7 MB.
- **Download/attribution note:** these are public-domain CC0 packs from Kenney.nl and OpenGameArt.org, chosen instead of paid/sign-in asset sites. The earlier "no third-party assets / single file" promise is replaced by "original code/characters + CC0 scenery/FX/audio in assets/".

### Tests & docs

- New `tests/assets.mjs`: validates v0.11.2, key asset URLs return 200, CC0 tile images load, the new map has walkable/reachable landmark tiles, solid props block movement, corruption stays on land, FX fire, recorded music/ambience elements exist and SFX sample pools play.
- `tests/run.sh` now runs 9 suites; README, CREDITS, tests README and project page document the new map, assets folder and CC0 licences.

---

## v0.11.1 — Controllers & Christmas (2026-12-20)

A small seasonal release: gamepad support for the main hero and local co-op, plus a cozy Christmas event with snow, lights, festive ads and two unlockable event looks. Still one static `index.html`, no assets and no backend changes.

### Controller support (Gamepad API)

- **Standard gamepad support.** Polls `navigator.getGamepads()` each frame with connect/disconnect listeners; works with Xbox, PlayStation and generic standard-mapping pads. Browsers expose a pad after its first button press.
- **Controls:** left stick / D-pad moves, right stick aims (falls back to facing/move direction), **A** attacks and confirms, **X** = skill one, **Y** = skill two, **B** = dash / back, **LB** = interact with Mira or the bench, **RB** = dash (alt), **View** = Finds, **Start** = pause/menu. Title: ←/→ (D-pad, shoulders or left stick) switches class carousel; **A** or **Start** starts.
- **Menus:** A activates the primary button (victory Continue, Next wave, Resume, Back), B closes, Start closes; X opens Upgrades from the wave card. D-pad still moves in game.
- **Local co-op:** with **Play with a friend** on, a second connected controller drives Player 2's movement while Player 2 keeps auto-attack.
- **Feedback:** the hint bar switches to controller labels once a pad is used; Help lists the full mapping; Settings shows the connected pad name; rumble follows the existing *Tiny vibrations* haptics setting (via `vibrationActuator` when available).
- **Controller can't type the name field** — use the last saved/default island name or type with a keyboard first.

### Christmas event

- **Auto seasonal window.** Active **Dec 1 – Jan 6** local time by default; Settings → Seasonal event has **Auto / On / Off** plus a status line. Off removes all event visuals and rewards instantly; On previews it any time of year. Honours the device clock.
- **Title scene & world:** falling snow, snow-capped island hill, decorated tree with star on the hill and in the world (near the beach and plaza), string lights across the plaza/bench/Mira's stall, snow-dusted tiles, gift boxes, Mira in a Santa hat with a lit stall, and mini Santa hats on ads.
- **Holiday flavour:** pop-ups switch to holiday headlines and subs; Mira and the companions get seasonal chat lines; the lo-fi soundtrack gains a soft sleigh-bell layer over the same chord progression (respects mute/music and boss intensity).
- **Event medals & looks:** **Winter Warmth** (clear wave 3 during the event) unlocks the **Santa Hat** cosmetic; **Cozy Christmas** (clear wave 10 during the event) unlocks the **Reindeer Antlers**. Both auto-equip when first earned and persist in the wardrobe; Mira's counter lists the event looks while the event is on (owned ones remain equippable after the season).
- **No wave/gameplay changes:** same ladder, enemies, bosses and drops; the event is purely festive.
- **Performance:** snowfall is capped, screen-space and skipped/frozen with particles off or reduced motion; all art is procedural Canvas, no images.

### Tests & docs

- New `tests/controller.mjs` (mock gamepads: carousel, start, movement, right-stick aim, attack/skills/dash, Start/B/View/LB, two-pad local co-op, menu Continue) and `tests/christmas.mjs` (date window boundaries, off/on toggle, world visuals, Mira grid, wave 3/10 unlocks only during event).
- `tests/run.sh` now runs 8 suites; README/help/controls document controllers and the event; baseline `finds` test pins the event off for stable look counts.

---

## v0.11.0 — Cozy wave RPG (2026-12-20)

The island becomes a cozy wave RPG in one self-contained page again. A living welcome scene, redesigned and renamed classes, a pure wave ladder with a victory banner after every wave, an island Finds collection, Mira's cosmetics counter, and an optional global scoreboard on Supabase.

### Welcome redesign & branding

- **One living title scene.** A hand-drawn Canvas panorama — breathing sun, drifting clouds, island hill, palms, bench, kettle steam and tumbling ad cards — replaces the static CSS sky. Animation stops when the run starts and honours reduced motion.
- **Class carousel.** The 3×3 class grid became one featured card with a wide portrait, role, description, stat bars and skills; arrows, dots, swipe and ←/→ keys switch classes.
- **One loud action.** The name field and `wash ashore as <Class> →` live in a start card with the caption under it. Scoreboard, How to play, Fullscreen and the local co-op switch are quiet utility chips; patch notes moved to the footer strip.
- **Renamed label.** The game calls itself a **cozy wave RPG** in the title, meta tags, help and docs. The title card's build tag matches this entry.

### Class redesign — visual + gameplay

Every class was renamed (ids stay for old saves), redressed in the chibi Canvas style with new looks, and given a clearer role:

- **Firewall** (ex-AdBlocker) — shield & bubble tank. Bubble Wrap pops into a knockback burst; Block List now also shields nearby friends.
- **Verifier** (ex-Fact-Checker) — marked-target finisher. Deals +25% to marked ads; Citation darts, Peer Review and Source Check chains keep their healing.
- **Plaintext** (ex-Reader-Mode) — line-beam sniper. Keeps piercing beams and speed; a Plain Text Cannon kill refunds 4s of dash cooldown.
- **Tinkerer** (ex-Engineer) — turrets & overclock. Up to two turrets; Overclock supercharges their fire rate and adds 2s to their life.
- **Patcher** (ex-Medic) — healer. Regeneration plus a Triage aura that ticks healing onto nearby friends.
- **Glitch Gremlin** (ex-Hacker) — sabotage chains. Backdoor makes marked ads burst with damage and a brief stun when killed; Lag Switch stuns and marks nearby ads.
- **Showrunner** (ex-Streamer) — hype AoE. Damaging ads fills a Hype meter; at 100% the next skill is empowered (+50% size and damage).
- **Lorekeeper** (ex-Archivist) — marks & shields. Every third hit widens the cleanse and extends marks; Public Record now shields the party and lightly heals instead of big healing.
- **Arbiter** (ex-Moderator) — crowd control. Deals +20% to stunned ads and stuns last 0.3s longer.
- Companions mirror the updated four companion kits; class medals, help copy and carousel cards use the new names.
- Drop-only cosmetics were added to the hand-drawn renderer: Shell Necklace, Flower Crown and Tiny Kettle.

### Pure wave ladder & victory banner

- **No more difficulty tiers or modes.** Super Easy / Easy / Normal / Hard / Super Hard / Endless wording is gone from the HUD, banners, cards, bot chat, help and medals. Everything is simply **Wave 1, Wave 2…**; the HUD dot still shifts colour with depth.
- **No special waves.** Checkpoints, checkpoint Joy, their panel/shortcuts and the wave-10 victory block/confetti were removed. Every clear uses the same flow.
- **One smooth curve.** Waves 1–10 keep their tuned recipes. From wave 11 enemy HP grows +0.14/wave, base damage +0.06/wave, damage pressure +0.05/wave from wave 7 with **no cap**, crew grows to 20 by wave 17 and speed to +18% by wave 19 — every wave is strictly harder than the one before.
- **Clear bonus rises** from `10 + 4n` to `10 + 7n` to replace the removed checkpoint Joy smoothly.
- **Uniform death rule.** Dying during any wave fight restarts the current wave with your Joy and upgrades kept; during a boss fight you wake at the bench.
- **Medals repointed.** Wave 11/15/20/25/30 milestones still grant Beyond the Ladder, Tea Break, Deep Static, Kettle On and Ad Infinitum. Online medals were removed.
- **Victory banner after every wave.** A full-screen **VICTORY · Wave N cleared!** panel shows ads cleared, wave time, Joy earned, XP earned and the reward, with a victory chime and confetti (skipped with reduced motion). **Continue** (or Enter/Space) opens the normal clear/upgrade card — one extra tap per wave.

### Island Finds collection book

- **10-entry catalog:** the seven wave items plus Shell Necklace, Flower Crown and Tiny Kettle, each with a rarity, one-line description and icon/portrait.
- **Rarity-weighted drops:** Common 6 / Uncommon 3 / Rare 1, chosen only from finds still available; drop cosmetics leave the pool once unlocked. When nothing eligible remains, waves fall back to Jar of Joy.
- **Finds panel** from the pause menu (with `Finds X/10` progress): locked entries show a silhouette and “Not found yet”; owned entries show description, count ×N, first-found wave/date, and Equip/Unequip for drop cosmetics. Saved in `save.finds`; older saves migrate their existing item counts cleanly.
- **Cosmetics moved to Mira.** The Upgrade shop now holds run upgrades only.

### Mira, the wandering dock NPC & shopkeeper

- Mira is a real NPC with her own waypoint routine along the south-shore dock and pier: walks between the stall, sand and pier edge, pauses to tidy up, and turns to face you when you approach.
- She waves and greets with speech bubbles when you come close, hails you from across the dock, says goodbye when you leave, reacts to purchases and comments on wave clears nearby. She never fights and ads cannot hurt her.
- **F = talk to Mira**: her counter sells the 8 Joy-priced looks, equips any owned look (including drop-only Finds looks once unlocked), and shows a context-aware greeting and the Update/Shop flow. A new shopkeeper apron/sun-hat look and name tag distinguish her from the party.

### Online multiplayer & Vercel removed

- All online co-op code and UI are gone: title button, lobby, `?room=` invite boot, WebRTC/signaling, guest shop/skills/chat/wall sync, spectators, host handover, rejoin, relay settings, TURN storage and the online achievements.
- Deleted `api/signaling.js`, `api/blob-rooms.js`, root `package.json`/`package-lock.json`, the fake-Redis harness and the co-op/wall/handover suites. README deployment notes are GitHub Pages only.
- Local **play with a friend** same-keyboard co-op stays.

### Global scoreboard (Supabase)

- **RPC-only schema.** New `public.scores` table (one row per browser UUID) with RLS enabled and no direct anon access. `submit_score` validates name length/characters/blocked words, one of the 9 class ids and wave range 1–99999, then upserts only if the new wave is at least the stored wave; `get_scoreboard` returns the top 25 with rank, name, class, wave, achieved date and a short client tag. Both run `security definer` with execute granted to anon.
- **Off by default.** Settings → **Global scoreboard** posts the current best when enabled and auto-updates on each new best cleared wave. Nothing is sent while off, and no request is made until you open the board or turn it on.
- **Board panel** from the title and pause menus: top 25, your row highlighted, posting-status hint, enable-and-post shortcut, loading/empty/error states and Refresh. Privacy copy in Settings and Help explains exactly what leaves the browser.
- **Honest limit.** Waves are client-reported, so a modified browser can forge a score; the board is friendly, not anti-cheat.

### Tests & docs

- **New test harness:** `tests/serve.cjs` static server; suites for `smoke`, `waves`, `victory`, `finds`, `classes` and mocked `scoreboard` in `tests/run.sh`, plus updated `tests/README.md`.
- Online suites and fake Redis were removed. Vercel and online sections were removed from the README; the full old notes remain in the entries below for context.

---

## v0.10.0 — Blob room fallback (2026-11-09)

Rooms no longer wait for an Upstash account. When the Redis environment is absent, the same room desk runs on the Vercel Blob store that is already connected to this project.

### How it works

- **Ping reports the mode.** `POST /api/signaling {action:"ping"}` returns `mode: "redis" | "blob" | "none"` and booleans for each credential family. Redis is always preferred when present.
- **Per-writer files, no shared documents.** Presence lives in each peer's own `p/{id}.json`; every signal or chat line is its own immutable message blob under the recipient's inbox; the host owns `host.json`, `mutes.json` and `backup.json`. Paths are HMAC'd with a server salt, so the public store cannot be enumerated by room code alone.
- **Same contract.** Create, join, poll, signal, leave, promote, backup, takeover, chat and mute behave identically: tokens, four-peer rooms, server-side chat filtering, 1.5s chat rate limit, host mutes and handover state. Delivery is best-effort polling rather than atomic Redis lists, and chat lands in about a second.
- **No long-poll in Blob mode.** The desk returns immediately; clients default to ~1.2s polling.

### Verified live

Against `https://adblock-island.vercel.app` in Blob mode:

- **Co-op**: create/join over the public URL, guest spawned on the island, movement mirrored (`1652 → 1681`), chat filtered server-side (`hi … [link]`).
- **Wall + banner + relay**: a guest pinned a note to the host's wall, the guest saw the next wave banner, the relay panel opened.
- **Handover**: three browsers, host left, successor adopted the island, third guest stayed connected under the promoted host.

All four committed suites pass locally; the co-op, wall and handover suites also pass against production.

## v0.9.1 — Room setup diagnostics (2026-11-09)

A small release to make the one deployment step obvious.

- **`ping` reports which storage names are missing.** `POST /api/signaling {action:"ping"}` now returns `env: { url, token }` booleans beside `storage`, so a failed room setup can be diagnosed from the live URL.
- **The lobby has a try-again button.** After a create/join error, retry the same action without retyping the code, so connecting the store does not require a reload.
- **Clearer error copy.** It names the exact Vercel path (Storage → Create → Upstash Redis) and states that no redeploy is needed.

## v0.9.0 — Shared wall & guest banners (2026-11-09)

The last section of the roadmap that did not need an account or a rewrite.

### The bench wall is shared

- **Guests read and write the host's wall.** Sitting at the bench as a guest asks the host for its notes (`wall`), shows them read-only, and lets the guest pin one. The host validates and stores it (`note`), broadcasts the updated wall, and keeps it across sessions like any local note.
- **Hearts stay local.** The host's own wall keeps its heart behaviour; guest notes arrive without hearts so there is no hidden vote surface.
- **Moderated by the host.** A duplicate note or a note under three characters is refused; the host's own note rules apply.

### Guests see the schedule

- **Wave banners are broadcast.** Each `startWave` sends the same kicker, tier, note and incoming count to every guest, so the room reads the same screen.

### Relay and spectators

- **TURN relay settings.** A new panel in Settings stores `urls`, `username` and `credential` in this browser and adds the relay to new peer connections. STUN is still the default; nothing ships with credentials.
- **Spectator chip.** Watchers get a "spectating · 1–4 follows" chip, and the hero-switch keys still swap the camera.

### Tests

- **`tests/wall.mjs`** joins a room, pins a note to the host's wall, checks the host stored it, verifies the guest sees the next wave banner, and opens the relay panel. `bash tests/run.sh` runs it alongside the smoke, co-op and handover suites.

## v0.8.0 — Co-op polish & long-poll (2026-11-09)

A pass over the three bugs the phase-6 build exposed, plus the quality-of-life gaps around them.

### The room desk got faster and cheaper

- **Long-polling.** `poll` now holds the request for up to 8 seconds, checking the inbox as it waits. Chat and signaling land in about a second, and each client uses a handful of requests per minute instead of a request every 1.2 seconds. Clients send `wait: 8000` and re-poll immediately after a long poll returns.
- **Snapshot cadence adapts.** Desktop stays at 10 snapshots/second; touch devices drop to roughly 6/second.
- **Guests see their own cooldowns.** The host sends remaining skill and dash cooldowns in each snapshot; the guest action bar and touch buttons show the same rings as solo play.
- **Guest pause and wave cards.** The pause panel gains a real **leave the island** action, and each guest's personal shop opens with the wave number, tier and reward that just landed.

### Online achievements

- **Room Crew** — clear a wave with an online hero.
- **Handover Hero** — take over as the new host.
- **Front Row** — join a room as a spectator.

### Fixes

- **Chat and mute calls now carry the room code.** Without it the server rejected them; long-polling exposed the missing field.
- **Poll scheduling no longer dies on a stale scope error**, and a poll that resolves after leaving a room cannot schedule another.
- **The lobby stops rebuilding under a click** when membership has not changed.

### Tests and assets

- **A committed Playwright harness.** `tests/` includes a fake Redis, a solo smoke test (including "zero API calls offline"), a two-browser co-op test (movement, server-side chat filtering), and a three-browser handover test. `bash tests/run.sh` runs all three.
- **Fresh screenshots** captured from the real build: title, room lobby, a guest island, and the phone title.

## v0.7.0 — Vercel room service (phase 6) (2026-11-09)

Phase 6 hardens the room itself. Everything runs inside the existing Vercel function — no new infrastructure, no second deploy target.

### The room desk is now the authority for the room

- **Peer tokens.** `create` and `join` return a server-issued token. Polling, signaling, chat, handover and mute calls are rejected without it, so one tab cannot spoof another peer's id.
- **Server-side moderation.** Free text goes to `POST /api/signaling` with `action: "chat"`. The server strips links to `[link]`, masks a blocked-word list, limits each voice to one line every **2 seconds**, and refuses chat for muted peers.
- **Server-enforced mutes.** The host's mute button calls the server (`mute`), which records the flag on the peer and rejects that peer's chat. The client no longer has to trust the host tab for this.
- **Rate limits and size caps.** Each peer is limited to **45 requests/second**, signals are capped at **64 KB**, bodies at **320 KB**, rooms at four peers, and codes are validated. Chat and system messages share the same inbox channel.
- **System lines.** Joining, leaving, promoting and taking over now post a system line to the room log.

### Handover, on the same service

- The backup, `promote` and `takeover` actions now require tokens; only the current host can write a backup, and any token-holding peer can take over when one exists.
- Guest recovery was corrected: a dropped guest now waits for a re-offer, rejoins as a guest while the host is alive, and only takes over when the host's presence has gone stale. The host keeps a dropped hero warm for 12 seconds so a reconnection resumes the same hero instead of spawning a new one.

### Fixed

- **The lobby no longer rebuilds on every poll.** It renders only when membership, connection state or join mode changes, so buttons no longer detach under a click.

### Still honest

- Vercel functions are HTTP request/response, so this is a room service, not a persistent game server. Gameplay is still host-simulated; a dedicated simulation server, full anti-cheat and a human moderation process remain later work.

## v0.6.0 — Host handover & spectators (phase 5) (2026-11-09)

The room survives the host, watchers get a camera, and chat gets a voice with rules.

### Host handover

- **A backup in Redis.** The host uploads a compact game state every 10 seconds (and once more when leaving): every hero, monster, projectile, hazard, beam, turret, pickup, wave flag and the corruption grid. Backups expire in 120 seconds.
- **A named successor.** When the host leaves, the next connected hero is told to take over and everyone else is told to wait. The successor calls `takeover`, adopts the state — itself becomes the player hero, the old host's hero becomes an AI bot — promotes itself through `promote`, and re-offers WebRTC connections to every remaining guest.
- **Crash fallback.** If the host vanishes without a handover message, the first remaining hero tries `takeover` from the last backup; if there is none, the room finally closes.
- **Guests stay.** They no longer abort on a host channel close while a handover is in progress; they wait for the new host's offer and resume from the adopted state.

### Spectators

- **Join as a watcher.** The lobby has a `join as: hero / spectator` switch. Watchers spawn no hero on the host and send no input.
- **Their own camera.** A spectator follows the room, and `1`–`4` picks a hero to follow. Their own avatar is not drawn.

### Host-filtered chat

- **One line of free text.** The chat panel keeps the six presets and adds a 140-character line. The host strips links to `[link]`, masks a small blocked-word list, rate-limits each speaker to one line per 1.5 seconds, and can mute any guest.
- **Spectators talk through the room log**, since they have no hero to put a bubble over.
- **Honest scope.** This is host-side filtering, not a moderation team or a server-side policy engine.

### Still not shipped

- Dedicated servers, true server-side moderation, anti-cheat and ranked play. Handover is best-effort: it needs the successor to stay connected and a backup to exist.

## v0.5.0 — Guest tree & quick chat (phase 4) (2026-11-09)

Co-op gets its own economy, its own drinks and a way to talk without a chat log.

### The guest tree

- **Your Joy, your upgrades.** Kills credit the hero who landed them, and guests now spend that Joy in the same six-upgrade tree as the host: **Clarity Lens** (+10% damage), **Deep Breaths** (+15 max HP), **Barefoot Speed** (+5% move), **Wide Broom** (+18% cleanse), **Cool Head** (-7% cooldowns) and **Joy Magnet** (+20% Joy).
- **The host validates every purchase.** A guest sends a buy request; the host checks rank, cost and wallet, deducts the Joy, applies the stat to that hero and acknowledges the new rank. Ranks and wallet ride back in snapshots.
- **Its own panel.** <kbd>U</kbd> opens the guest tree at any time, and the host opens it automatically after a cleared wave. The host's tree stays the host's.
- **Kettle break.** <kbd>R</kbd> heals a guest for 30% of max HP once per wave; the allowance resets on the next clear.

### Preset chat

- **Six lines, bubbles only.** <kbd>C</kbd> opens *nice bonk!*, *behind me*, *pop-ups!*, *kettle break?*, *thank you* and *brb*. The hero says it in a bubble that every client sees through the snapshot.
- **No free text.** Presets are validated on the host, so there is no unmoderated channel to run.
- Hosts and guests both get the panel in an online session; the solo chat log is untouched.

### Still not shipped

- Host migration (the host leaving still closes the room), moderated free-text chat and spectators remain phase-5 work.
- The guest tree is applied host-side; there is no client-side prediction of a purchase before the host confirms.

## v0.4.0 — Guest skills & rejoin (phase 3) (2026-11-09)

Online co-op gains the abilities, choices and recovery a shared run needs.

### Guest abilities

- **Q and E work for guests.** The keys send a skill request; the host executes that class's skill on the guest's hero using the same monsters, beams, rings and particles as the solo kit. All damage is still credited to that hero and stays host-authoritative.
- **Dash works for guests.** Space requests a short dash along their aim; the host moves the hero with terrain checks and knocks ads aside.
- **Guest shields count.** Host-side contact damage now spends a guest hero's shield before HP, and shield timers tick per hero.

### Guest upgrades

- **A personal choice after each clear.** When the host clears a wave, every guest gets a small shop card: **sharper** (+12% damage), **steadier** (+15% max HP and a full heal) or **quicker** (+6% speed). The pick applies to that hero on the host and is acknowledged back.
- **Host upgrades stay the host's.** The main Joy shop still belongs to the host's hero; guests get their own lane without sharing the host's currency.

### Recovery and reachability

- **Automatic rejoin.** If a guest's data channel drops, the guest retires its dead peer, rejoins the same room up to three times and waits for the host to spawn it back in. The host drops the vanished hero and accepts the new one.
- **Stale-peer cleanup.** A guest that leaves on purpose removes its peer record immediately instead of waiting out the 30-second sweep.
- **TURN hook.** `window.ADBLOCK_TURN = { urls, username, credential }` adds a TURN relay to the WebRTC config for symmetric NATs. No credentials ship by default, so a plain deployment is still STUN-only.
- **Late joiners and host-leave** keep working as in phase 2.

### Limits

- Guest skills are a faithful-but-approximate port of each class kit, not the exact solo code path. Potions, the full upgrade tree for guests, host migration and moderated chat remain later work.

## v0.3.0 — Online co-op (phase 2) (2026-11-09)

The room is now a run. One host runs the island; up to three guests join it from their own keyboards.

### One island

- **Host starts the run.** The lobby's **start co-op** button (host only) begins a normal run and spawns every connected guest as a real hero on the host's simulation.
- **Guest input.** Guests send a frame 20×/s: movement vector, world-space aim angle and whether attack is held. The host moves each guest through the same partner update path, class-flavoured auto-attack included.
- **Snapshots.** The host broadcasts 10×/s: every hero (host, companions, guests), monsters, projectiles, beams, hazards, game turrets, wave state, island clarity, boss flags, and the corruption grid once a second.
- **Own camera.** Guests render the host's world and their own avatar from snapshots, with a follow camera and local interpolation, so each player watches their own hero instead of the host's screen.
- **Host authority.** Guests never simulate damage, spawning or cleansing locally; their local attacks, skills and dash are suppressed so the host stays the only truth. Guest HP, level, Joy and shield come back in snapshots.
- **Kill credit.** The hero who lands the last hit earns the monster's Joy and XP; guest XP rolls over into levels (and a little max HP) on the host, and both ride back in the snapshot.
- **Pop-ups reach everyone.** Pop-Up Imps can target a remote hero. The host opens the pop-up on that guest's screen over the data channel; **✕** pays 3 Joy to that hero and damages the imp, **CLICK HERE** takes the usual random 25–75% health cut from that hero.
- **Late joiners.** A guest who connects after the run starts gets a hero and a `hello` snapshot. If a guest leaves, their hero is removed. If the host leaves, guests get a notice and return to the lobby.
- **Phase 2 limits, stated plainly.** Guest class skills, dash, potions and upgrade choices are not wired yet; upgrades are the host's call this build. No TURN, no reconnect, no host migration.

## v0.2.0 — Room codes (phase 1) (2026-11-09)

The first online build. The island itself is untouched; this release connects players before it puts them on the same beach.

### The lobby

- **`play online` button.** It sits directly under **wash ashore** and uses the same `.big-btn` style, so the title screen has one obvious pair of doors.
- **Create or join.** Open a room to get a six-character code (no `0`, `O`, `1`, `I`), or type a friend's code. Up to **four heroes** per room.
- **Invite links.** `?room=CODE` opens the lobby with the code filled in.
- **Live roster.** The lobby lists every hero, their class, who is host, who is you, and a green dot plus round-trip ping once the data channel is open.
- **Leave on close.** Closing the panel, pressing `Esc`, or clicking the backdrop leaves the room and closes the peer connections. The host leaving closes the room for everyone.

### The handshake

- **`api/signaling.js`** is a single Vercel function: `create`, `join`, `poll`, `signal` and `leave`. It stores room metadata and the SDP/ICE handshake in **Upstash Redis** (REST), with a two-hour room TTL and a 30-second stale-peer sweep.
- **WebRTC data channels** connect every guest straight to the host. STUN only (no TURN yet), ordered channels, and a ping/pong every 2.5 seconds for the latency readout.
- **No gameplay state crosses the wire yet.** Everyone stays in the lobby; spawning heroes into one island is phase 2.

### Honest limits

- Needs the free Upstash Redis store connected to the project. Without it the lobby says room codes are not switched on and the rest of the game plays as before.
- No accounts, no chat, no host migration, no reconnect, no anti-cheat. If the host leaves, the room closes.
- The offline build still makes **zero network calls**; the lobby is the only thing that talks to the server.

### Housekeeping

- `npm`-free deployment: the function has no dependencies, and the site still needs no build step.
- Version **0.2.0**; release zip rebuilt.

## v0.1.0 — Online beta, back to normal (2026-11-09)

First release on the **online-beta** branch, and a reset of the version count for the networked era. The page and the file do not change shape: one `index.html`, one page, different notes.

### Modes back to normal

- **Halloween theme removed.** The Settings toggle, the `HALLOWEEN` title badge, the autumn-dusk palette, the pumpkin moon, fog, bats, jack-o'-lanterns, pumpkin ground decor and the cached Halloween overlay are all gone. The island draws its normal day palette, sky, clouds and vignette again; text goes back to the standard paper/ink colours.
- **Four-boss Mania removed.** The `MANIA` title badge, its rules note and the Settings → Four-boss Mania toggle are gone.
- **Split ladder stops at two.** At **75% HP** a boss still splits once into two smaller halves, and the halves cannot split again. The live cap is **two**.
- **One boss, 33% per wave.** Once the island is **64%** clear, each wave has a **33%** chance to wake the Algorithm (down from 50%). A failed roll tries again on the next wave.
- **Speed rule trimmed.** Two live bosses move and attack **25% faster**; the unreachable +50% three/four-boss tier is gone.

### Death is normal again

- **Dying no longer wipes the run.** You wake at the bench with full health, the same as the pre-Mania build.
- **Endless keeps your progress.** Dying during an Endless fight restarts the current wave and keeps your Joy and upgrades. The old "Mania reset to wave 1" path and its toast are removed.

### Balance for solo and co-op

- **Waves scale with the party.** Each extra human adds up to **+6 ads** (30% of the crew, hard-capped at 22 in a wave) and **+55% monster health**. Solo numbers are unchanged.
- **The Algorithm scales too.** Boss health gets the same **+55%** per extra hero.
- **Wave 1 was fixed to include the partner.** The co-op partner used to spawn after wave 1 was planned, so wave 1 always used the solo recipe; the partner now arrives before the first wave.

### Words and versions

- **micro-MMO → micro-RPG** across the page title, description, social metadata, title card and help panel; the pending list now talks about online co-op rather than "MMORPG essentials".
- **Version reset to 0.1.0** on the title card, the build tag, the README and the release zip. This branch's notes start here.
- **Vercel-ready.** The page needs no build step and no environment variables yet; `/api/signaling` and the Upstash store arrive with room-code co-op.

## v0.9.8 — Fullscreen option (2026-11-04)

A small title-screen and settings addition. No gameplay changes.

- Added a **fullscreen** button to the title screen, alongside help and co-op.
- The Settings fullscreen button now toggles in and out and updates its label.
- Fullscreen is best-effort: if the browser blocks it, the game explains instead of failing silently.
- AdBlock Island does **not** lock orientation; portrait and landscape both stay available as before.

## v0.9.7 — Upgrade exit & ad trap (2026-11-04)

Two flow changes.

### Leaving upgrades starts the next wave

- After a wave clear, opening **Upgrade** and then closing the shop now starts the normal **10-second next-wave countdown** automatically.
- Buying upgrades still does not start anything by itself; you can browse until you leave.
- Checkpoint upgrades are unchanged: they still return to the checkpoint panel first.
- The help panel and wave-cleared subtitle now describe the new flow.

### "CLICK HERE" is a trap

- Pop-up ads now have a real **CLICK HERE** button, separate from the ✕.
- Clicking the CTA takes a random **25–75%** of the player's **current health** (ignores wave damage pressure), shakes the screen, marks the player, and closes the pop-up without Joy or a monster hit.
- Clicking the ✕ still rewards Joy and damages the imp as before.
- The help panel warns: click the ✕, never CLICK HERE.

## v0.9.6 — One boss, 50% per wave (2026-11-04)

The boss encounter is no longer a guaranteed pair or a guaranteed spawn.

- **One boss only.** The opening pair roll is gone. `spawnBoss()` always creates a single Algorithm.
- **50% chance per wave.** Once the island is **64% clear**, each wave rolls a **50%** chance to wake the boss. If the roll fails, it tries again on the next wave. The encounter can only happen once per run.
- The roll is per wave, not per frame, so standing still does not reroll it.
- Splits, the 75% HP ladder, smaller children, +25%/+50% speed tiers and randomised beams/summons are unchanged.
- The help panel and Mania note now explain the one-boss, 50%-per-wave rule.

## v0.9.5 — Boss split lock (2026-11-04)

A small fix for the four-boss ladder.

- Once **four bosses are live**, splitting stops for the rest of that fight. Previously a low-health survivor could split again after you killed one, refilling the arena.
- From that point the four (or however many remain) can be killed **one at a time**. The boss bar moves to the next live Algorithm, and partial rewards still apply.
- The lock resets when the boss fight ends and when a new run starts.
- The 75% split ladder, smaller children, +25%/+50% speed tiers and randomised beams/summons are unchanged.

## v0.9.4 — Boss split ladder (2026-11-04)

The Algorithm now splits on a readable health ladder instead of a one-off twin.

### Splitting

- A boss splits at **75% health**, not 50%.
- The parent is consumed by the split and replaced by **two smaller bosses**. Each child can split once at 75%, so **1 → 2 → 4**.
- Split bosses shrink with each generation: **82%** of the parent's size, then **67%**. Their hitbox radius shrinks with the art.
- **Four-boss Mania** remains in Settings. Turn it off and only the first generation splits, stopping at two.
- The split itself does not pay a boss reward; only killing the final live boss ends the fight.

### Speed

- **1 boss:** normal speed.
- **2 bosses:** **+25%** movement and attack tempo.
- **3–4 bosses:** **+50%** movement and attack tempo.
- The multiplier applies to movement, beam cooldowns, radial volleys and ad-break timing.

### RNG

- Boss beams are randomised: **1–2 beams** per cast, with random spread, length, width and wind-up.
- Summons are randomised: **1–3 adds** at the first threshold and **2–4** at the second, with random types and positions. Behemoths are a rare roll.
- Multi-boss add caps and smaller spawn particles still apply, so the extra bosses do not turn into a particle firehose.

### Performance

- Keeps the v0.9.3 boss-fight resolution budget: 1.1× desktop / 1.0× touch while bosses are live.
- Split bosses are smaller, which reduces both the hitbox and the pixels each one paints.

> *Stutter? Sure. That's what ads do.*

## v0.9.3 — Boss-fight performance (2026-11-04)

A focused hotfix for the moment the Algorithm arrives with friends.

### Rendering

- **Boss fights render at a lower resolution.** The canvas drops to 1.1× on desktop and 1.0× on touch while any boss is alive, then restores the normal cap when the last one dies. The scene is still sharp enough for a boss fight and much cheaper to fill.
- **Fewer ornaments per boss.** When more than one boss is live, each body draws fewer glitch rows and two orbiting sponsored cards instead of four.
- **Cached sponsored cards.** The orbiting cards are pre-rendered once instead of redrawing their text every frame.
- **Cached boss-bar gradient.** The health bar no longer rebuilds its gradient every frame.
- **Nameplate budget.** Multi-boss fights cap nearby monster nameplates, so the screen does not spend its frame on 20 tiny labels.

### Boss adds

- Boss adds are capped at **8 live** during multi-boss fights, and each boss summons fewer at the 70%/36% thresholds.
- Summoned adds use a much smaller spawn burst, so four bosses cannot dump hundreds of particles in one frame.
- Boss radial volleys are **6 projectiles** instead of 9 when more than one boss is live.
- Single-boss fights keep the original add counts and 9-projectile volleys.

## v0.9.2 — Performance & four-boss Mania (2026-11-04)

A performance patch with one Mania option. No class, dock or theme rewrites.

### Performance

- **Canvas resolution cap lowered to 1.5× on desktop and 1.25× on touch devices.** It still looks crisp, and it removes roughly 44–65% of the pixels a 2×/3× screen used to push every frame.
- **60 fps render ceiling.** Logic still updates every animation frame, but 90/120 Hz screens no longer redraw the whole canvas twice as often as needed.
- **Cached full-screen gradients.** The ocean gradient, normal vignette and Halloween layer are built once per size instead of every frame.
- **Halloween overlay is now an offscreen layer.** The pumpkin moon, wash and vignette are composited once; only the fog and bats animate. The duplicate normal-theme vignette is skipped while Halloween is on.
- **Minimap terrain is cached.** The static island is drawn once to an offscreen canvas; each minimap refresh only redraws corruption, markers and the camera box.
- **Lighter water pass.** Fewer wave lines, a wider sampling step and fewer sparkles, with the same overall look.
- **Touch-aware effects.** The Halloween overlay and ocean pass use fewer fog bands, bats and wave samples on touch devices.

### Four-boss Mania

- The Algorithm's pair chance is now **50%** (was 40%).
- New **Settings → Four-boss Mania** toggle, on by default. Each boss can split **twice** below **50% health**, so one boss can still become four as the health bar drops. The live cap remains **4**.
- Turn the toggle off to restore the old one-split rule. Partial boss rewards, the `×N` boss bar and the final-defeat collapse are unchanged.

## v0.9.1 — Halloween readability (2026-11-04)

A small patch for the new seasonal theme. No gameplay changes.

### Theme

- Replaced the dark inverted Halloween palette with a **warm autumn-dusk** palette: parchment surfaces, dark ink, pumpkin-orange accents and a violet-to-peach title sky.
- The theme no longer flips text to cream on light panels, so the HUD, chat, class cards, settings and boss panels stay readable.
- **Wave changes got a contrast pass:** the wave banner now uses a solid paper backing, hard dark labels, darker kicker/note text, a high-contrast `cleared` green and a deep raspberry `warn` state.
- Secondary text (`--ink-soft`, `--ink-faint`) is darker in the theme for wave notes, role labels and quest lines.
- Kept the pumpkin moon, soft fog, bats and jack-o'-lanterns; the canvas wash is now a light amber/violet tint instead of a dark vignette.

## v0.9.0 — Archivist, Moderator & the dock (2026-11-04)

Two new classes, a real south-shore dock, a Halloween theme, and a companion pass.

### Two new classes

- **Archivist / support.** Index Dart pierces and marks an ad, Cross-Reference marks and briefly stuns a cone, and Public Record heals and shields nearby friends while marking every ad in a wide ring. 100 HP, 0.90 power, 1.1 HP/s regen.
- **Moderator / crowd control.** Ban Hammer knocks and stuns, Lock Thread roots a crowd, and Mass Ban is a wide knockback/stun/damage shockwave. 135 HP, 0.95 power, and 10% less incoming damage.
- Both classes ship with procedural Canvas art: portraits, distinct silhouettes, headgear, held gear (stamp staff / gavel), projectiles, hit effects, HUD icons (`ledger`, `gavel`, `lock`), class-select cards and their own wave-5 medals (**Due Diligence**, **Thread Locked**).
- The class picker now shows **nine classes**.

### Dock and shopkeeper

- The south shore now has a real **dock** (planks, posts, crates, lantern, bobbing boat and sign) with a minimap marker.
- **Mira** the shopkeeper has a stall, awning, jars, a nameplate and an `F` prompt. The panel is honest about scope: the place and the character exist, while the shop, boat travel and dock quests are the next expansion.
- The interaction prompt follows you between the kindness bench and the dock.

### Companions

- The AI healer is gone. Companions are exactly two, drawn from **AdBlocker, Reader-Mode, Archivist and Moderator**, and they never heal the real player. **Fact-Checker** and **Medic** remain player-only classes.
- The Archivist companion marks ads; the Moderator companion stuns them. Their damage stays at 10% of the player's.

### Halloween theme

- **Default-on Halloween theme** with a Settings toggle: dark-purple paper and panels, a pumpkin moon, low fog, bats, jack-o'-lanterns on the beach, a purple sea, and a **HALLOWEEN** badge on the title screen.
- The canvas gets a fog/vignette overlay; the HUD and title screen use the same palette so it reads as a theme rather than a tint.
- Turn it off in **Settings → Halloween theme** for the original pastel island.

### Notes

- The Archivist/Moderator classes and the dock no longer appear in the pending list: they shipped.
- Docs, README and the release zip are updated for v0.9.0.

## v0.8.0 — Mania (2026-11-04)

Mania mode is live. Death resets the run, and the Algorithm brings friends.

### Death resets the run

- Dying now restarts the run at **wave 1 (Super Easy)**. Joy, upgrades, level, XP, boss progress and island corruption reset with it.
- The death animation still plays, then the island resets. There is no bench respawn.
- Medals, notes, settings, cosmetics and lifetime bests still persist.

### Boss mania

- The Algorithm encounter has a **40% chance** to spawn **two bosses at once**.
- Any boss below **50% health** summons another boss. Cap: **4 active bosses**.
- Downing one boss pays partial Joy and XP; only the last one triggers the island collapse and the Algorithm Unplugged medal.
- The boss bar and off-screen marker show `THE ALGORITHM ×N` while more than one is live.

### Title

- The title screen now carries the **MANIA** badge and a rules note: death resets the run, two bosses can spawn, bosses split at 50%.
- The page title and social metadata read **AdBlock Island: Mania**.

### Notes

- The Archivist, Moderator, dock and shopkeeper were still planned at this point; they shipped in **v0.9.0**.

## v0.7.0 — beta (2026-11-04)

Endless mode, checkpoints, mandatory upgrades and a damage curve. The campaign still ends at wave 10; the door after it now goes somewhere.

### Endless mode

- Clearing wave 10 changes the final button from **Keep going** to **Enter Endless**. Wave 11 begins **Endless mode**: there is no final wave, and the tier label, banner and HUD all say so.
- **Checkpoints every three endless waves.** Waves **11, 14, 17, 20…** pause the island and pay a checkpoint bundle: **80, 100, 120… Joy** (`60 + 20 × checkpoint`).
- A checkpoint is a real pause. The upgrade shop opens, and the next wave is locked until you buy at least one upgrade (or every upgrade is maxed). **Step away** lets you leave the checkpoint and wander; the wave card brings it back. `Esc` and the close button will not skip it. *(Corrected in the footnote below: Continue is now always available.)*
- **Dying in Endless restarts the current wave.** Joy, upgrades and checkpoint progress are kept. The old bench respawn still applies in the campaign.
- The HUD wave card shows `Endless`, the current depth, and the enemy damage pressure. The pause screen remembers your deepest endless wave.

### Upgrades before every wave

- After every wave clear, the next wave is **gated**: while you can afford an upgrade and have not bought one since the clear, the card replaces **Next wave** with **Upgrade first**. `Enter`, `N` and the wave card all go through the same gate. *(Corrected in the footnote below: the next wave is always available.)*
- Free items and cleansing do **not** open the gate. Spending Joy does.
- If nothing is affordable, the island lets you pass rather than soft-lock the run.
- The wave panel now spells out the gate instead of hiding it behind a disabled button.

### The ads hit back

- Enemy damage gains a pressure multiplier on top of the existing wave recipe:
  - waves 1–6: **×1.00**
  - waves 7–10: **×1.05 → ×1.20**
  - wave 11+: **×1.50**, rising by ×0.10 per wave and capping at **×2.60**
- It applies to contact hits, the Algorithm, sponsored beams, flyers and pop-up damage. By wave 16–20 an unupgraded 85–100 HP hero dies in a few hits; the same wave is survivable with **Deep Breaths** ranks and a little care.
- A late death with no vitality ranks now suggests Deep Breaths instead of silently letting the run stall.

### Achievements

Five new medals join the gallery:

- **Beyond the Ladder** — enter Endless mode.
- **Tea Break** — reach your first endless checkpoint.
- **Deep Static** — reach wave 20 in Endless.
- **Kettle On** — reach five endless checkpoints.
- **Ad Infinitum** — reach wave 30 in Endless.

### Planned: 4-player online rooms

Not shipped. The online-beta branch still ships single-player and same-keyboard co-op; v0.1.0 is the deployable base it builds on. The plan for the next online step:

- **Vercel** hosts the static game plus a tiny signaling API. A free Redis store (Vercel Marketplace/Upstash) holds room codes and SDP/ICE.
- **4 players per room**, joined by a short room code or link.
- **One player hosts the simulation.** WebRTC data channels carry inputs and snapshots; the host is authoritative for ads, waves, the boss, the island and checkpoints.
- **No accounts, no anti-cheat, no host migration.** If the host leaves, the room closes. Cross-device saves and moderated public chat remain later work.
- Phases: deploy → room lobby/signaling → 2-player sync → 4-player polish (TURN, reconnect, chat).

The networking lives behind a `NET` module that is a no-op offline, so the single file and the zips stay offline-capable.

### Distribution

- `adblock-island-beta-v0.1.0.zip` is rebuilt from `index.html`, `README.md` and `CHANGELOG.md`.
- The game is still one HTML file with no build step, no CDN, no fonts and no backend. v0.1.0 makes no network calls.

### Footnote — run-only progression (2026-11-04)

This is a correction to the same v0.7.0 release, not a new version.

- **Joy and upgrade ranks reset to zero at the start of every run.** Level, XP, boss progress and island corruption reset too; run progress is no longer written to `localStorage`.
- **The next wave is always available.** Upgrading is optional again: choose `Upgrade` if you want, or take `Next wave` immediately. Checkpoint `Continue` is always enabled.
- Medals, kindness notes, settings, collected items and lifetime bests still persist.

### Footnote — companion damage (2026-11-04)

- The two AI companions now deal **10% of the player's current damage** per hit. They no longer use fixed damage rolls, and they do not inherit the Engineer's overclock window. The human same-keyboard partner is unchanged.

## v0.6.7 — beta (2026-11-02)

Massive changes: class identity pass. Every class now has its own silhouette and held gear instead of sharing the Reader's robe, cape and pointed hat — the Engineer gets a hard hat and a swinging wrench, the Medic a cross cap and a syringe staff, the Hacker a hood, visor and handheld terminal, the Streamer headphones, a mic boom and an antenna. The Engineer, Medic, Hacker and Streamer also stopped borrowing the Reader's attack: they now throw their own wrench bolts, syringes, exploit bolts and hype shards, each drawn as a real prop with its own hit behaviour (turret shots fire visible bolts, syringes patch you on impact, exploit bolts pierce and mark, hype shards pierce a crowd). Class cards, in-game sprites and projectiles all read as different kits now.

### Bug fixes

- **New classes borrowed the Reader's attack.** `doAttack()` had no branches for Engineer, Medic, Hacker or Streamer, so all four fell through to the Reader's piercing beam. Each one now has its own projectile, hit behaviour and sound.
- **New classes borrowed the Reader's body.** `drawHeroBody()` only special-cased AdBlocker and Fact-Checker; everything else was drawn with the Reader's cape, robe and pointed hat. The four new kits now have their own silhouettes and headgear.
- **Projectiles all looked the same.** `drawProjectiles()` only knew three shapes, so every class shot rendered as the same recoloured circle. Wrench bolts, syringes, exploit glyphs and hype shards now have real art.
- **Piercing shots hit the same ad every frame.** A single shard could tick against one target repeatedly and delete a boss in a fraction of a second. Projectiles now track what they have already hit.
- **Turrets dealt invisible damage.** Turret fire was instant with no travel or miss chance. Turrets now launch visible bolts.
- **The overclock buff only boosted damage.** It now also shortens attack cooldown by 40%, as the description promised.
- **Patch notes were listed oldest-first** under a heading that says newest-first. The list is now genuinely newest-first.
- **The PATCH NOTES button rendered as a raw link.** It was an `<a>` wearing the `.big-btn` class, so it stayed inline: default link colour and underline, and no full-width hit area. It now renders exactly like *wash ashore*.

### Distribution

- The release zip (`adblock-island-beta-v0.6.7.zip`) is a **self-contained static build**: one `index.html` with all CSS, JavaScript, canvas art, audio and save data inline. No CDN, no fonts, no `fetch`, no WebSockets, no backend.
- It runs from `file://`, from GitHub Pages, or from any static host you upload it to. Drop the `index.html` on a host and it plays.
- **Co-op is local, not networked.** "Play with a friend" puts player two on the same keyboard (arrow keys) on the same screen. There is no online matchmaking, no peer-to-peer and no server — a single static HTML file cannot provide those on its own. The zip is fully playable online as a single-player/co-op game; it is not an online multiplayer client.
- The submission zip lives at the repo root as `adblock-island-beta-v0.6.7.zip` and is intentionally **not committed** to git; it is rebuilt from `index.html`, `README.md` and `CHANGELOG.md`.

## v0.6.6 — beta (2026-11-02)

Massive changes combined: achievements + toasts + medal gallery, four new classes (Engineer, Medic, Hacker, Streamer) with unique icons and projectile visuals, class-specific attack effects, PATCH NOTES button, and mobile/web optimization pass. Single-file build, no backend. Submission zip refreshed.

## v0.6.5 — beta (2026-11-02)

Massive changes: added class-specific projectile visuals and unique attack effects so each class throws distinct projectiles (turret bolts, syringes, exploit bolts, hype beams) instead of identical reskins. Submission zip refreshed.

## v0.6.4 — beta (2026-11-02)

Massive changes: added unique class icons (turret, syringe, terminal, broadcast) so each class is visually distinct instead of looking like a reskinned mage. Submission zip refreshed.

## v0.6.3 — beta (2026-11-02)

Massive changes: added four new classes — Engineer (deployable turrets + Overclock), Medic (heals and shields), Hacker (exploits and marks), and Streamer (wide AoE hype beams). Each has unique stats, skills, and achievements. The class picker now shows all seven classes. Submission zip refreshed.

## v0.6.2 — beta (2026-11-02)

Massive changes: added a new **Engineer** class with deployable turrets and an Overclock burst, plus a full achievement pass — seven new medals (Algorithm Unplugged, Shield Wall, Sharpshooter, Speed Reader, Better Together, Big Spender, Spotless), unlock toasts, and a medal gallery in the pause screen. Wave, class, co-op, economy and cleanup milestones now all grant medals. The submission zip was refreshed.

## [0.6.1] — 2026-10-30

A **quieter phone HUD**. Nothing on the island changed — the same handful of facts was being told three times, and now it is told once. Desktop is untouched, and moving a mouse brings the full layout straight back.

### At a glance

| Element | Before | After |
| --- | --- | --- |
| Top band | 170 px tall, XP bar, four-line wave card | 144 px tall, `Lv N` chip, two-line wave card |
| Tool buttons | five unlabelled icons | mute, chat and pause |
| Clarity card | ring + objective sentence + bar | ring and percentage only |
| Wave banner | 105 px, 3.2 s on screen | 71 px pill, 1.9 s |
| Pop-up windows | up to 3 | up to 2, spawned in the middle band |
| Toast tray | 4 messages, 3 s each | 2 messages, 2.2 s each |
| Touch buttons | SKILL/BONK label chips | icon only, thinner edges |
| Companion state | hidden below 860 px | one quiet line under the wave card |

### Changed

- **The top bar consolidates.** The player card drops its XP bar — a `Lv N` chip sits beside your name instead — and shrinks from 66 px to 56 px. The wave card goes from four lines to two, with the crew folded onto the count line (`4 left · 4 pop-ups`). The clarity card keeps its ring and percentage and loses the objective sentence and progress bar, which repeated what the ring already said.
- **Five tool buttons become three.** Mute, chat and pause stay; help and settings were already one tap away in the pause panel, so they no longer sit over the play area.
- **The wave banner is a pill, not a paragraph.** It loses the tier note, halves in height, and stays on screen for 1.9 s instead of 3.2 s. It also sits lower now, at 21% of the screen, so it clears both top cards while it is up.
- **Pop-up ads are capped at two on a phone**, in the middle band, so they never land under the top cards or the thumb buttons.
- **The toast tray keeps two messages**, for 2.2 s instead of 3 s, in smaller type.
- **Touch buttons lose their floating SKILL/BONK labels** and carry thinner borders and softer shadows. Tap targets are unchanged in size — thumbs still need them.
- **Companion state is visible on phones again.** The status chips were `display:none` below 860 px, so the health and down timer of your two allies never showed on the platform where it matters. A single quiet line under the wave card now carries it, in rose when someone is down.

### Verified

- 11 phone-HUD checks at 390×844: level chip replaces the XP bar, two-line wave card naming the crew, companion line, tool row down to mute/chat/pause, ring-only clarity card, no floating button labels, help and settings still reachable through pause, pop-up cap of two, toast tray of two, and a mouse restoring the full desktop layout.
- A touch soak cleared wave 1 with the pop-up cap never exceeded, the compact banner clearing both top cards, and no runtime errors.

## [0.6.0] — 2026-10-30

A **balance pass across the whole island**: fewer but realer allies, a ladder that reads like stages instead of a multiplier, and damage numbers that finally reflect the class you picked.

### Your party

The seven roaming locals are gone. Whichever class you leave on the title screen supplies the two heroes already on the island, so the party is always all three classes and always yours.

| Hero | Class | What they bring |
| --- | --- | --- |
| **Tidal** | AdBlocker | The line to stand behind: a short, wide swing that keeps ads off you. |
| **Moss** | Fact-Checker | Marks ads for extra damage and patches you up 8 HP on a cooldown. |
| **Juniper** | Reader-Mode | Reaches across a crowd from the back and keeps the flanks clean. |

Pick the AdBlocker and you wash ashore beside **Moss** and **Juniper**; pick the Reader and you get **Tidal** and **Moss**. They cleanse, chip ads, mark, heal, and can now be **knocked out** — a downed companion sits out 14 seconds and walks back from the bench at 60% health, and the HUD chips (or, on a phone, the ally line) name each one with their health or their timer.

### The ladder

`STAGE_CREWS` replaces the old type-pool maths. Every stage is a fixed recipe, so the preview on the cleared-wave card always matches the fight, and each tier introduces something instead of just multiplying the last one.

| Wave | Tier | Crew | Health | Damage |
| --- | --- | --- | --- | --- |
| 1 | Super Easy | 4 pop-ups | ×0.55 | ×0.60 |
| 2 | Super Easy | 3 pop-ups, 2 banners | ×0.70 | ×0.72 |
| 3 | Easy | 4 pop-ups, 2 banners | ×0.85 | ×0.84 |
| 4 | Easy | 3 pop-ups, 2 banners, 1 mimic | ×1.00 | ×0.95 |
| 5 | Normal | 4 pop-ups, 2 banners, 2 mimics | ×1.15 | ×1.05 |
| 6 | Normal | 4 pop-ups, 3 banners, 2 mimics | ×1.30 | ×1.12 |
| 7 | Hard | 4 pop-ups, 2 banners, 2 mimics, 1 behemoth | ×1.42 | ×1.20 |
| 8 | Hard | 3 pop-ups, 3 banners, 3 mimics, 2 behemoths | ×1.55 | ×1.28 |
| 9 | Super Hard | 4 pop-ups, 3 banners, 3 mimics, 3 behemoths | ×1.68 | ×1.36 |
| 10 | Super Hard | 5 pop-ups, 3 banners, 3 mimics, 3 behemoths | ×1.80 | ×1.45 |
| 11+ | Super Hard+ | the same shape, one more ad per wave up to 20 | +0.10 a wave | +0.06 a wave |

### Added

- **Crew readouts.** The wave card names what is still standing (`2 pop-ups · 1 behemoth`) instead of only counting it, and the cleared-wave panel previews the next crew by type.
- **Companion down and revival.** A companion knocked to zero HP is out for 14 seconds, then walks back from the bench at 60% health with a line about what they missed.

### Changed

- **Harder across the board.** Late crews are bigger (13 ads at wave 9, 14 at wave 10, up from 11 and 12), wave damage multipliers climb further (Super Hard is ×1.45, up from ×1.27), contact attacks land every 1.3–0.92 s instead of 1.5–1.05 s, player invulnerability after a hit drops from 0.62 s to 0.5 s, and Banner Bat flyers are faster and hit for 9 instead of 8.
- **The scaling layers no longer stack into sponges.** Monster health carried both a wave multiplier and a level-plus-elapsed-time multiplier; the elapsed-time term is gone and the per-level term drops from 0.13 to 0.05. On a level-10 save, wave 10 is about 2.6× base health instead of roughly 4.2×, while the stage table carries the curve. A maxed level-10 AdBlocker needs around 40 seconds of clean damage for the Super Hard crew instead of minutes.
- **Class power is real.** `playerDamage()` now applies the class damage stat, which had been defined and then ignored: Fact-Checker 0.92, AdBlocker 1.00, Reader-Mode 1.16. The tank keeps its sustained sword, the checker pays for its healing, the reader gets its advertised output.
- **Companions can no longer steal kills.** Their finishing hit used to pay 20% Joy and XP because only player damage counted; a kill is now the party's kill at full value.
- **The Algorithm fights back.** Its free damage from bystanders is capped at two helpers for about 3.5 DPS (seven locals used to solo the fight), and its health is sized to expected player damage — 1100 + 95 per level, down from 1500 + 170 — with sponsored beams and banner volleys arriving more often and 22 contact damage instead of 20.
- **The help panel tells the truth about who is beside you**, naming your companions, explaining that they are the classes you did not pick, and leaving the other locals to the kettle.

### Fixed

- The class `damage` stat had no effect on any attack.
- A companion landing the last hit cut your reward to a fifth.

### Verified

- 23 headless checks against the real page: ladder counts and health curve, crew recipes through `startWave`, class damage ordering, full-value party kills, the cleared-wave card, companion down and revival, boss sizing and capped chip damage, and i-frames swallowing a second hit.
- An autopilot soak cleared waves 1 and 2 (9 ads, first medal, first item, level 3) with no runtime errors and no deaths.

## [0.5.4] — 2026-10-29

Beta launch polish.

### Added

- **A social preview card.** `social-card.jpg` is a 1200×630 crop of the title screen with the beta badge, used by Open Graph and Twitter cards, so links to the game unfurl as the island instead of a bare URL.
- **Fuller link metadata.** The head now carries `og:url`, `og:site_name`, `og:locale`, `og:image` (with type, size and alt text), `twitter:card`, `twitter:title`, `twitter:description` and `twitter:image`, plus a canonical URL and app names for iOS.
- **Screenshots in the README.** Desktop title screen, a wave-cleared card showing the achievement and the next-wave preview, and the phone title screen.
- **`robots.txt` and `sitemap.xml`** so the public page is indexable and the beta is easy to find.

### Changed

- **The beta now counts from zero.** Every release in this log is numbered `0.x`, from `0.0.0` to this build, so the version line matches the project's actual status. The title badge, the build tag, the page metadata and the help panel all read the same `VERSION` constant.
- **The local storage keys changed.** They are now `adblock-island.save.v0`, `adblock-island.notes.v0` and `adblock-island.settings.v0`. These are storage-schema tags rather than game versions; progress, kindness notes and settings saved under the old keys do not carry over, so the first visit after this build starts fresh.
- The page now has a `<noscript>` card explaining that the island needs JavaScript, instead of a dead title screen.
- Description and preview copy mention the beta and the current version.

## [0.5.3] — 2026-10-29

The wave card gets keyboard manners.

### Added

- **`Enter` takes the next wave.** With the wave-cleared card open, `Enter` does exactly what the pink *Next wave · 10s* button does and starts the countdown. If you dismissed the card, `Enter` brings it back instead of skipping the choice.
- **`U` opens upgrades from the card.** Pressing `U` while the card is open jumps straight to the shop, same as the *Upgrade* button, and leaves the wave cleared and waiting for you.
- A quiet `Enter next wave · U upgrade` hint sits under the next-wave preview on desktop, and both buttons carry a tooltip. The hint is hidden on touch, where the buttons are the only input.

### Changed

- The help panel's controls line now lists `Enter` next to `N` wave choice and `U` upgrades.

## [0.5.2] — 2026-10-29

The wave ladder keeps its promise.

### Fixed

- **Waves stopped after the island had been restored once.** `updateWaves` bailed out whenever the island-clarity victory flag was set, so returning players got the wave 1 ads, killed them, and then nothing: no cleared popup, no reward and no way to call the next wave. The clarity victory and the wave ladder are now independent, and every visit can climb from Super Easy to Super Hard again.
- **The cleared-wave popup could be swallowed.** It used to be a one-shot 800 ms timer that only fired while the game was in the `playing` state, so pausing, being knocked out, or the island-restored panel opening at the same moment could lose it. The choice card now lives on a retry counter in the update loop: it opens when play resumes, survives a pause or a knockout, and reopens after the victory panel is dismissed.
- Waves cleared while the Algorithm is on the island still wait for the boss (that interruption is deliberate), but the popup is no longer lost in the process.

### Verified

- A save with `won: true` now clears waves 1→10: every wave spawns its full crew (4, 5, 6, 7, 8, 9, 9, 10, 11, 12 ads), every clear opens the choice card with the right medal or item, and wave 10 shows the "You saved this island from serving ads" win card.
- Pausing immediately after a clear, dying during it, and finishing the boss at the same moment all still lead to the popup.

## [0.5.1] — 2026-10-29

Beta, labelled.

### Added

- **A beta badge on the title screen.** A loud `beta · v0.5.1` pill sits next to the "wholesome micro-MMO" kicker, and the build tag in the bottom-right corner now reads `v0.5.1 · beta`. The pill's tooltip and the help panel's "This build" block both say the build is a beta.
- **A "Still pending" section at the top of these patch notes**, covering the achievements and items that are still thin, and the MMORPG essentials — online multiplayer, accounts, moderated chat, parties, quests, economy, anti-cheat, live ops — that a static page cannot provide on its own. Mirrored in the README.

### Changed

- The page `<title>` and `<meta name="description">` now say **beta** and the current version, so link previews and search results match the build.
- The help panel's "This build" block points at the pending list instead of implying the game is finished.

## [0.5.0] — 2026-10-29

Waves become a ladder you climb on purpose.

### Added

- **Upgrade or next wave.** Clearing a wave no longer rolls straight into the next one. A card opens with what you just swept, the story chapter you unlocked, the reward you earned and a preview of the next tier. **Upgrade** opens the shop; buying things never starts the next wave. **Next wave** starts a **10-second countdown** on the card under your portrait. The countdown pauses while the shop or any panel is open, and `N` or tapping the wave card reopens the choice if you dismissed it.
- **Medals.** Six achievements, tracked on the pause screen and kept between visits: First Sweep (wave 1), Polite Static (wave 3), They Brought Friends (wave 5), Banner Bane (wave 7), Hold the Line (wave 9) and Island Saved (wave 10).
- **Free items.** Waves without a medal hand out something instead: Spare Broom, Wool Blanket, Spare Lens, Worn Sandals, Cool Cloth, Jar of Joy or Kettle Break. Most are a free upgrade rank; the rest are Joy or a full heal. Found items are listed on the pause screen.
- **A story chapter per wave.** The island log runs from "the first pop-up bursts like wet paper" to the kettle at the end of the ladder, one short entry per clear, also written into the chat log so you can reread it. Waves 11+ have a small pool of extra entries.
- **An ending for the ladder.** Clearing **Super Hard** (wave 10) shows *"You saved this island from serving ads"*, fires the confetti, awards the Island Saved medal, and unlocks endless **Super Hard+** waves. The victory is remembered in the save.

### Changed

- **Every run starts at Super Easy.** Waves used to resume from `save.wave`; now the ladder always begins at wave 1, while levels, Joy, upgrades, medals, items and the island itself persist. Restarting the climb is the point, not a punishment.
- **The boss no longer eats a wave.** If the Algorithm interrupts the schedule, the wave is marked held and re-spawned properly once it is dealt with, instead of being counted as cleared with no ads on the field.
- The HUD wave card is now a button when a wave is cleared ("cleared · tap to choose") and shows the countdown while one is running.
- The pause screen "current plan" follows the wave state, and the help panel documents the choice, the countdown and the ladder's ending.

## [0.4.3] — 2026-10-29

The island gets its story told.

### Added

- **A backstory in the help panel.** Pressing `H` now opens with "The story so far": the ads came with the tide, the locals kept the kettle on, and you wash ashore with a broom and nowhere else to be. Two short paragraphs above the existing plan, class abilities, controls, ads, waves and co-op blocks.
- **A credit and disclaimer footer.** The bottom of the help panel names it as an original solo project by [@inodepi](https://github.com/inodepi), links to the source, and notes that every asset is hand-written — no third-party art, fonts, audio, or libraries — and that the game is a work of parody with no real advertisers involved.
- **README: backstory, how to play, patch notes, disclaimer.** The readme now opens with the island's story, then a seven-step how-to-play that matches the actual game loop (classes, aim, cleansing, waves, the Algorithm, the bench, co-op), then a patch-notes table covering every release from 0.0.0 to 0.4.3, then a plain-language disclaimer: original work by inodepi, no third-party assets, no affiliation, no data collection.

### Changed

- The "note on the fiction" paragraph moved into the fuller disclaimer at the end of the README, so the affiliation and parody notice sits next to the ownership statement instead of being buried mid-document.

## [0.4.2] — 2026-10-29

The title screen gets the phone treatment too.

### Changed

- **The class picker is compact on phones.** The three full-width portrait cards are now short rows: a cropped portrait on the left, name, role and description on the right, abilities underneath. On a 390×844 phone the title card drops from 1424px to 948px tall and each class card from roughly 450px to 125px, so all three classes fit on one screen instead of one and a bit.
- **Phone-sized class blurbs.** Each class has a two-line description for the compact card, so nothing is cut off with an ellipsis. Desktop and tablet keep the original longer copy.
- Tighter title spacing under 500px (logo, tagline, name field, button, links) so the "wash ashore" button and the whole picker share the first screen.

## [0.4.1] — 2026-10-29

A phone-sized pass over the controls.

### Fixed

- **Touch controls no longer eat the screen.** The thumbstick and the four action buttons scale with the viewport: BONK drops from 82px to 61–67px on phones, the two skills from 60px to 45–49px, and the dash from 50px to 37–41px, while tablets and desktops keep the larger layout. The whole cluster stays inside the safe-area insets.
- **The HUD card fits its content.** Its width is now pinned to the space beside the tool row instead of shrinking to the nickname, so the HP and XP numbers are no longer clipped and the audio/chat/help buttons can't sit on top of it. On very narrow phones the tool buttons compact and the JOY box steps aside.
- **The wave banner** keeps its tier on one line and sits below the top cards instead of on top of them.
- **Short and landscape screens.** The title screen now scrolls from the top instead of centering itself out of reach, so "wash ashore" can't be pushed off-screen, and full-screen layers use `dvh` so a mobile browser's toolbar can't cover the bottom controls.

## [0.4.0] — 2026-10-29

Waves, a friend on the arrow keys, and aim that stops guessing.

### Added

- **Waves.** Ads now arrive in crews instead of trickling in. Difficulty climbs from **Super Easy** through **Easy**, **Normal**, **Hard**, **Super Hard**, into endless **Super Hard+**, with more ads, more health, more damage, and faster movement each step. Clearing a crew pays bonus Joy and XP, then the island takes a 4–5 second breath.
- **Wave notifications.** A banner announces every wave and every clear, a HUD card under your portrait tracks the current wave, tier, and remaining ads (or the countdown to the next one), and the locals comment in chat. The boss interrupts the schedule, and the card says so.
- **Same-keyboard co-op.** Turn on "play with a friend" on the title screen for a second hero on the arrow keys. They move with arrows, auto-swing at whatever they face, take real damage, and share the camera, the wave, and the Joy. The camera holds both heroes and leashes player 2 to one screen.

### Changed

- **Aim no longer depends on device detection at all.** If the mouse moved or clicked recently, the mouse is aiming — no media query, no pointer-kind flag. Touch input simply clears the flag. Moving a mouse on a touchscreen laptop also flips the HUD back to the desktop layout, so the mode is always visible.

### Fixed

- The AdBlocker's auto-sword could still draw attention to the wrong direction; it now has its own arc colour and never modifies the aim.

## [0.3.2] — 2026-10-29

Attacks now go where you point.

### Fixed

- **Aim assist was pulling swings sideways.** It picked the ad nearest to the *player* inside the aim cone, so a closer ad could steal a swing from the one you were actually pointing at. It now picks the ad nearest to your **aim line**, and large bodies get a much smaller amount of extra grace, so a boss standing next to you can no longer drag your attack 30–50° off target.
- **The AdBlocker's auto-sword was hijacking the aim.** It reused the normal attack direction and swept a full 360°, so every 0.85 s the visible swing snapped to whichever ad was closest — including ones behind you — while your buffered mouse aim appeared to be ignored. The sword now has its own animation, swings only in the forward arc, and never touches the direction you aimed.

### Changed

- The auto-swing draws its own small gold arc, separate from the shield bash, so you can tell the two apart.

## [0.3.1] — 2026-10-29

The mouse works everywhere now.

### Fixed

- **Mouse aim on hybrid devices.** The game used to pick touch mode purely from the `(pointer: coarse)` media query, so a touchscreen laptop, a tablet with a trackpad, or a Chromebook treated the mouse as if it did not exist. Aim now follows whichever device was used last: move the mouse and it takes over instantly, tap the screen and the thumbstick takes over again.
- **Aim keeps updating over the HUD.** Pointer moves were only tracked on the canvas, so the aim froze while the cursor crossed the minimap, chat, or top bar. They are tracked window-wide now.
- **Mouse aim is instant.** The hero used to ease toward the cursor with a short smoothing delay, which read as an unresponsive aim. It now points at the cursor exactly.

### Added

- Two faint pips in front of the hero show the aim direction at a glance.

## [0.3.0] — 2026-10-29

Aiming, weapons, and paperwork.

### Added

- **The AdBlocker gets a sword.** The mallet is gone; the tank now carries a proper arming sword and shield. Gold trim arrives at level 3, a steel glow at level 6.
- **Short-range auto-attack for the AdBlocker.** The sword swings on its own every 0.85 s at the nearest ad within 64 px, for a small slice of damage. Stand your ground and the crowd in front of you keeps chipping away even when you are busy blocking, dashing, or reading the wall.
- **Aim assist.** Attacks snap onto the nearest ad inside the aim cone (about 24° on desktop, 34° on touch), so shots land where you meant them to instead of where your thumb happened to be.
- **Version display.** The current version sits on the title card and in the help panel.
- **Docs.** A full README and this changelog.

### Changed

- **Desktop aiming is free again.** The mouse no longer locks onto enemies. Point wherever you like — including while walking — and the character aims there. If the mouse sits still for 8 seconds, aim falls back to the direction you are walking, so keyboard-only play still works.
- **Phones aim where you move.** The stick direction is the aim direction, with the leading cursor pip showing it, and attacks pick the nearest ad in that direction.

### Removed

- The enemy-lock reticle from 0.2.0. It was helpful, but it stole the cursor from players who wanted to keep aiming by hand.

## [0.2.0] — 2026-10-29

### Added

- The aim cursor travels with the player: it rides ahead of you while walking, and a mobile pip shows the stick direction.

## [0.1.0] — 2026-10-29

### Added

- **The cast is now chibi MMORPG adventurers**, drawn procedurally on the canvas with class armour, weapons, headgear, and idle flourishes: AdBlocker (plumed helm, kite shield, mallet), Fact-Checker (hood, cupid collar, magnifier staff), Reader-Mode (wizard hat, floating tome, quill wand).
- Gear tiers: gold trim from level 3, weapon glow from level 6.
- Each hero and local rolls their own skin and hair; bots spawn at levels 1–6 with visible weapons.
- Full-body class-select banners and a matching HUD portrait.
- The sitting pose actually sits on the bench instead of standing in front of it.

### Changed

- HUD portraits, cosmetic previews, bots, and the player all share one hero renderer.

## [0.0.0] — 2026-10-29

### Added

- Initial release: three classes (AdBlocker, Fact-Checker, Reader-Mode), four ad-monsters plus The Algorithm boss, Joy and clarity progression, permanent upgrades and cosmetics, roaming locals with chat, the kindness wall, procedural ocean and lo-fi audio, responsive retro-pastel UI, touch controls, and local save data.
- Deployed to GitHub Pages at <https://inodepi.github.io/adblock-island/>.
