# Dîlan – platform status and roadmap

Based on `card_game_platform_master_prompt.docx` (the master brief), checked against the code on 2026-12-02.
This file is the running record the brief asks for (section 25, points 13–14): what works, what's missing, what's next.

## 1. What Dîlan is today

**Live:** https://name-that-song-1.onrender.com (Render free plan, auto-deploys from GitHub `main`).

**Technology (as it is now):**
- One page, no build step: `index.html` (≈4,060 lines: home, song game, Who is it?, looks/shop, i18n, sounds), plus separate files
  `konkan.js` (Konkan table UI, ≈1,120 lines), `konkan-rules.js` (shared rules for browser + server), `progress.js` (XP/levels/badges),
  `radio.js` (live radio), `people.js` (quiz data), three.js for the 3D song game.
- Server: plain Node.js `server.js` (no packages), `kk-server.js` (Konkan tables). Real-time uses **Server-Sent Events + POST** (not WebSockets).
- **No database.** Everything a player owns (coins, level, badges, looks) is saved only in that phone's browser.
- Languages: English, Kurmanji, Sorani (right-to-left), plus Arabic (right-to-left) and Turkish as temporary languages in `i18n/ar.js` and `i18n/tr.js`.
- Paused work: email + password accounts (`../accounts-paused/`), waiting for a database.

## 2. Brief vs. today, section by section

| § | Area | Status | What exists | What's missing |
|---|------|--------|-------------|----------------|
| 1 | Platform vision | Partial | 4 games: song game, Who is it?, Konkan, Pasra; 7 more table games listed as "soon" | Platform shell around them |
| 2 | Main sections + navigation | Partial | Bottom navigation: Home, Games, Profile, Settings | Games, Play, Tournaments, Shop, Friends, Settings, Notifications pages; one navigation bar |
| 3 | Home page | Good | Header with coins, language and settings; level strip; daily reward (7-day streak); live "playing online now" count; Play again row; game cards and table-game tiles | Notifications, friends playing, events (need accounts) |
| 4 | Modular game engine + registry | Good | `games/registry.js`; `table-kit.js` shared table parts (cards, seats + turn ring, Kurdish phrases/emotes, toasts, flying cards, dealing, bots, radio); Pasra built on it | Move Konkan onto `table-kit.js` (it still has its own copies) |
| 5 | Multiplayer | Good for Konkan | Public quick play, private codes, server-authoritative, hidden hands, bot fill, reconnect (25 s then bot), 1v1 / 4 / partners | Friend invites, ready status, match history, room browser; SSE is fine for now (WebSockets later if needed) |
| 6 | Bots | Good for Konkan | Follow rules, replace dropped players, marked 🤖 | Difficulty levels; per-game strategies as games are added |
| 7 | Card interface | Good | Big cards, drag/drop, smooth motion, meld tags, Sum box, Drop a meld | Card-size setting; clearer "valid move" hints |
| 8 | Turn timer | Partial | 45 s, server-authoritative online, ring countdown, auto-play | 30/60 s options, "time almost up" warning, repeated-timeout (idle) policy |
| 9 | Chat | Partial | Kurdish quick phrases + 6 emoji reactions | Text chat, private/friend messages, history, report / mute / block |
| 10 | Points & progression | Partial (on phone only) | Coins, XP, levels, 12 badges, profile | Wins / win-rate / match history, leaderboards (global/weekly/monthly/friends/per game), daily reward — all need the server to be cheat-proof |
| 11 | Shop | Partial | Coins buy outfits / hair colours | Card backs, table backgrounds, frames, inventory, equip/unequip, previews, rarity; payments later |
| 12 | Accounts | Built, paused | Email + password sign-up/login, auto-sync | Database, password recovery (needs an email service), picture upload, username change, Facebook later |
| 13 | Friends & social | Missing | – | Search, requests, invites, online status, messages |
| 14 | Tournaments | Missing | – | Prepare the module (brief: not needed in v1) |
| 15 | Languages | Good | en, kmr, ckb, **ar (temporary, RTL), tr (temporary)** – extra languages live in `i18n/<lang>.js` | Move en/kmr/ckb into `i18n/` too; native check of Kurdish, Arabic, Turkish; Who is it? clues still English in ar/tr |
| 16 | Kurdish identity | Partial | Daf/sun logo, flag colours, fonts, original tembûr menu tune, Kurdish phrases | Design system with subtle patterns/borders; sound packs (real recordings only) |
| 17 | Radio | Done (v1) | 13 live stations in 4 groups, volume, on/off | Separate mute; keep playing outside the table where possible |
| 18 | Settings page | Partial | One settings page: language, sound, music, card size, table colour, animations | Account and privacy sections (need accounts) |
| 19 | Notifications | Missing | – | Stored notifications + preferences |
| 20 | Design system | Partial | Consistent dark look, fonts | Shared components/tokens across all pages |
| 21 | Performance & security | Partial | Server-authoritative Konkan, hidden cards, rate limits on accounts | Free Render sleeps after 15 min (slow first load) and forgets files; economy is client-side (can be cheated) |
| 22 | Admin panel | Minimal | `admin.html` for song lists (password) | Users, reports, games on/off, shop items, announcements, stats, roles |
| 23 | Architecture | – | See section 3 below | – |

## 3. Recommended architecture (keep what works, grow it)

The brief says not to replace a working codebase blindly (§23). Dîlan works and is live, so:
- **Keep** plain JavaScript + the Node server, and split the big `index.html` step by step into modules (`app/`, `games/<id>/`, `i18n/<lang>.json`, `ui/`).
- **Add a database.** Recommended: **PostgreSQL on Neon (free, permanent)** — fits accounts, friends, leaderboards, match history and tournaments. (Alternative: Upstash Redis, already supported by the paused accounts code, but weaker for leaderboards/social.) Needs the owner to create the account and put the connection string in Render.
- **Game registry** (`games/registry.js`): id, name, icon, players, modes, status (live / soon / off), rules text per language, module files. Home and the Games page are built from it.
- **Shared table engine** pulled out of `konkan.js`: seats, turn ring/timer, chat & reactions, radio, card motion, result screen. Each new game adds only its rules, bot and table layout.
- **Server = source of truth** for anything that matters: hands, turns, scores, timers, XP/coins rewards (§21).
- Real-time stays on SSE for now (works on Render free); switch to WebSockets only if needed.

## 4. Roadmap (brief §24, adjusted to what exists)

- **Phase 1 – Foundation:** app shell + navigation, new Home, Games page (from the registry, with rules/modes), Profile, Settings page, i18n restructure (+ Arabic, Turkish if wanted), accounts live (needs DB).
- **Phase 2 – Game engine:** extract the shared table engine from Konkan; timer options; second game (Trix or Pasra) built on it.
- **Phase 3 – Multiplayer:** friend invites, ready status, room browser, text chat, report/mute/block, bot difficulty.
- **Phase 4 – Economy:** server-side points/XP, stats, leaderboards, shop with card backs + table backgrounds + inventory.
- **Phase 5 – Social & competitive:** friends, notifications, achievements on server, seasons, tournaments module.
- **Phase 6 – Advanced:** Kurdish sound packs (real recordings), more games, smarter bots, admin panel growth.

## 5. Risks

1. **No database** – blocks accounts, friends, leaderboards, fair rewards. Needs the owner's sign-up.
2. **Render free plan** sleeps after 15 min (first visit waits ~30–60 s) and wipes files on every update. A paid instance (~$7/month) fixes the sleep.
3. **One very large `index.html`** – risky to change; split gradually.
4. **Economy on the phone** – coins/XP can be edited by a determined player until moved to the server.
5. **Third-party streams** – radio stations and Deezer song clips can disappear at any time.
6. **Password recovery** needs an email-sending service (another sign-up); **Facebook login** needs a Facebook developer app and review.
7. **Translations** – Kurdish, Arabic and Turkish text written by AI should be checked by native speakers (§15).
8. **Payments** (shop purchases) need a business payment account later; build the shop so coins work first.

## 6. Decisions (owner, 2026-12-02)
- Database: **Neon Postgres** (owner creates the account and adds the connection string to Render as `DATABASE_URL`).
- Languages: add **Arabic and Turkish** — temporary for now.
- Technology: **keep and grow** the current plain-JS + Node setup.
- Party games (song game, Who is it?) **stay** next to the card games.

## 7. Done log
- 2026-12-02: master brief reviewed; this roadmap written.
- 2026-12-02 (Phase 1, step 1): `games/registry.js` (all 11 games with status, players, modes, rules); `app.js` app shell — bottom navigation (Home · Games · Profile · Settings, shown on menu screens only), Games page (filters, Live/Coming soon, How to play sheet, Play launches the game), Settings page (language, sound effects, menu music, card size, table colour, reduced animations). Konkan reads card size, table colour and reduced motion.
- 2026-12-02 (Phase 1, step 2): Arabic and Turkish. `i18n/ar.js` and `i18n/tr.js` hold all interface text (song game, Who is it?, Konkan, levels and badges, radio, navigation, Games page, settings, character labels, all 11 game names and descriptions). Arabic is right-to-left. Any missing text falls back to English. Who is it? clues stay English for now. Konkan quick-chat phrases stay Kurdish (Sorani script for Arabic, Kurmanji for Turkish).
- 2026-12-02 (Phase 1, step 4): new home (`home.js`). Header with 🪙 coins (opens the character shop), 🌐 language (the language row now hides until tapped; it shows open on a first visit) and ⚙️ settings. Daily reward: 20 coins on day 1 rising to 80 on day 7+, the streak resets if you miss a day (saved on the phone, like coins). "N playing online now" from a new server route `/kk/online` (count of connected Konkan players), refreshed every 20 s, tap to open Konkan. "Play again" row with the last games you opened. All in 5 languages.
- 2026-12-02 (Phase 2): `table-kit.js` – shared table engine. `pasra.js` – Pasra (Pişti) 1 vs 1 against a bot: 4 on the table (top one up), 4 cards each, same number or a Jack takes the pile, Pasra +10 (Jack on Jack +20), points A/J 1, 2♣ 2, 10♦ 3, most cards 3, play to 51/101/151, 30 s turn clock, tap-twice / drag / Play button, Kurdish phrases, radio, table colours, landscape layout. Two new badges (🎴 Pasra!, 🧹 Table Sweeper), XP and coins. All 5 languages (Turkish shows it as Pişti). Tested: full games to the end, 52 cards always accounted for, no errors.
- 2026-12-02 (Phase 3, step 1): online Pasra. `pasra-rules.js` (rules shared by phone and server), `pa-server.js` (server-authoritative 1 vs 1 tables: quick play, private code, host start, target 51/101/151, bot fills the empty seat, 30 s turns, a bot plays for anyone who drops out, rejoin after a reload, Kurdish phrases). Home "playing online now" counts Konkan + Pasra (`/online`). Tested: a full 3-round online game between two players, 52 cards accounted for on every move.

## 8. Next
- Phase 3: friend invites (share link), ready status, room list, bot difficulty (easy / normal / hard), typed chat with report / mute.
- Phase 1, step 3: accounts on Neon (needs `DATABASE_URL` in Render), then profile picture/username.
