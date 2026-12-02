# Dîlan – game-by-game tracker

From `Kurdish_Jawaker_Complementary_Master_Prompt.pdf` §1 and §25 ("keep a game-by-game completion tracker; never label incomplete games as completed").
Jawaker's store pages list "more than 50 games"; this tracker uses the catalogue in the brief.

**Status key:** ✅ playable (rules + scoring + end + tests) · 🟡 playable but something listed is missing · ⬜ not started.
**Modes:** S = solo, B = against bots (filled automatically), O = online with people, T = teams/partners.

## Summary (2026-12-02)
- ✅ 1 complete: Minesweeper.
- 🟡 3 partly done: Concan/Concan Partner and Basra (Pasra) – bots + online; Tarneeb – bots + online; Trix – bots only, online next.
- 2 party games (not on Jawaker, ours): Name That Song!, Who is it? – both playable.
- ⬜ everything else below.

## Card and trick-taking games
| Game | Players | Modes | Status | Notes / open questions |
|---|---|---|---|---|
| Tarneeb | 4 (2v2) | B O T | 🟡 | Playable with bots and online (`tn-server.js`: quick play, private table with a 4-letter code, host picks the target, bots fill empty seats, server deals and checks every move, other hands hidden, next hand starts by itself after 12 s, reconnect after a reload): bidding 7–13, trump choice, follow suit, Jawaker scoring (16 / 26 / −16), target 31/41/61, 30 s clock, hand fixed by suit. 10 rule tests incl. 1,000 bot hands (`tests/tarneeb.test.js`). **Missing: spectators, ranks.** Assumed where Jawaker is silent (from pagat): trick winner leads, all pass = redeal, bid made → defenders score 0, failed bid loses the bid amount |
| Syrian Tarneeb | 4 (2v2) | B O T | ⬜ | Variant of Tarneeb – separate mode |
| Egyptian Tarneeb | 4 (2v2) | B O T | ⬜ | Variant – separate mode |
| Tarneeb Estimar | 4 | B O | ⬜ | |
| 400 | 4 (2v2) | B O T | ⬜ | |
| Trix | 4 | B | 🟡 | Playable with bots: 4 kingdoms × 5 contracts (King of Hearts −75, Queens −25, Diamonds −10, Ltoosh −15/trick, Trix +200/150/100/50), doubling, hand fixed by suit, 30 s clock. 9 rule tests incl. 500 full deals (`tests/trix.test.js`). **Missing: online tables.** Assumed where Jawaker is silent (pagat): 13 cards, Ace high, owner picks order and leads, King/Queens/Diamonds end once those cards are gone, must play in Trix if able, doubling your own taken card = double loss, no gain |
| Trix Complex | 4 | B O | ⬜ | |
| Trix Partner | 4 (2v2) | B O T | ⬜ | |
| Trix Complex Partner | 4 (2v2) | B O T | ⬜ | |
| Hand | 4 | B O | ⬜ | Rummy family – reuses Concan meld engine |
| Hand Partner | 4 (2v2) | B O T | ⬜ | |
| Hand Saudi | 4 | B O | ⬜ | |
| Hand Saudi Partner | 4 (2v2) | B O T | ⬜ | |
| Russian Hand | 4 | B O | ⬜ | |
| Banakil | 4 | B O | ⬜ | |
| Complex CC | 4 | B O | ⬜ | |
| CC Partner | 4 (2v2) | B O T | ⬜ | |
| Baloot | 4 (2v2) | B O T | ⬜ | |
| Leekha | 4 | B O | ⬜ | |
| Bent Al Sbeet | 4 | B O | ⬜ | |
| Basra | 2 / 4 | B O | 🟡 | **Our "Pasra" uses Turkish Pişti rules.** Jawaker's Basra is the Egyptian game (sums, 7♦, Jack sweeps). Question for owner: keep Pişti as its own game and build real Basra too? |
| Estimation | 4 | B O | ⬜ | |
| Kasra | 4 | B O | ⬜ | |
| Kasra Partner | 4 (2v2) | B O T | ⬜ | |
| Kout Bo 4 | 4 (2v2) | B O T | ⬜ | |
| Kout Bo 6 | 6 (3v3) | B O T | ⬜ | |
| Batak | 4 | B O | ⬜ | |
| Omani 61 | 4 | B O | ⬜ | |
| Seven of Diamonds | 4 | B O | ⬜ | |
| El-Shayeb | 2–4 | B O | ⬜ | |
| Tonj | ? | | ⬜ | Rules to research |
| Concan | 2–4 | B O | 🟡 | Hand now matches the Jawaker clip: one ordered row (sideways: full-width big cards, you + chat on the left, Sum / Drop a meld on the right), drag slots a card in between two others, drawn card goes on the end. Melds are built by placing cards side by side in order (sets any order, runs in sequence); Sum and corner marks follow the row live; Drop a meld lays them all (opening needs 51). Works: drawing, discarding, melds, 51 to open, 2 rule sets, online, reconnect. Missing: spectators, text chat, ranks |
| Concan Partner | 4 (2v2) | B O T | 🟡 | Same as Concan |
| Ronda | 2–4 | B O | ⬜ | |
| Buraco | 2–4 | B O T | ⬜ | |
| Azneef | 4 | B O | ⬜ | |
| Azneef Partner | 4 (2v2) | B O T | ⬜ | |
| Barsis | 4 | B O | ⬜ | Also listed under board games – one game |
| Mor | ? | | ⬜ | Rules to research |
| Oglan | ? | | ⬜ | Rules to research |

## Board and strategy games
| Game | Players | Modes | Status | Notes |
|---|---|---|---|---|
| Jackaroo | 4 (2v2) | B O T | ⬜ | |
| Jackaroo Complex | 4 (2v2) | B O T | ⬜ | |
| Dama | 2 | B O | ⬜ | |
| Chess | 2 | B O | ⬜ | Legal moves, check, checkmate, stalemate, castling, en passant, promotion |
| Ludo | 2–4 | B O | ⬜ | |
| Dominoes | 2–4 | B O | ⬜ | |
| Dominoes Partner | 4 (2v2) | B O T | ⬜ | |
| Tawla 31 | 2 | B O | ⬜ | |
| Shesh Besh | 2 | B O | ⬜ | |
| Mahbooseh | 2 | B O | ⬜ | |
| Bank El-Haz | ? | | ⬜ | Rules to research |
| Snakes and Ladders | 2–4 | B O | ⬜ | |
| Okey | 4 | B O | ⬜ | |
| Okey 101 | 4 | B O T | ⬜ | |

## Other games
| Game | Players | Modes | Status | Notes |
|---|---|---|---|---|
| Saudi Deal | 2–5 | B O | ⬜ | |
| Monopo Deal | 2–5 | B O | ⬜ | Original artwork only |
| OONO | 2–4 | B O | ⬜ | Original name/art (not UNO branding) |
| UNO Plus | 2–4 | B O | ⬜ | Same – own name and art |
| Solitaire | 1 | S | ⬜ | Klondike |
| Spider Solitaire | 1 | S | ⬜ | 1, 2, 4 suits |
| Minesweeper | 1 | S | ✅ | Easy 9×9/10, Medium 16×16/40, Hard 16×30/99; first click always safe; flood reveal; flags; chording; timer; best times; tested in `tests/minesweeper.test.js` |
| Pool | 2 | B O | ⬜ | Physics game |
| Shoot It | ? | | ⬜ | Rules to research |
| Mafia | 6+ | O | ⬜ | Social deduction – needs people |
| Tito | ? | | ⬜ | Rules to research |

## Platform systems (brief §3–§24)
| System | Status | Needs |
|---|---|---|
| Quick play / private rooms / codes | 🟡 Konkan, Pasra | Room browser, room password, WhatsApp invite link |
| Bots fill empty seats, take over after disconnect | 🟡 Konkan, Pasra | — |
| Global level + XP | 🟡 on phone | Server + accounts |
| Per-game levels | ⬜ | Accounts |
| Competitive ranks (Bronze → Legendary) | ⬜ | Accounts + database |
| Tokens, tournaments, seasons, missions | ⬜ | Database (no real money – brief §5) |
| Friends, private messages, gifts, notifications | ⬜ | Accounts + database |
| Spectators (server-side hidden cards) | ⬜ | — |
| Room chat, team chat, mute/report/block | 🟡 quick phrases + emoji only | — |
| Custom quick messages | ⬜ | — |
| Card motion (game feel) | 🟡 Steps 1–6 of 7 done: timer ring turns red + pulses in the last quarter, ticks for your last 5 s, your-turn chime + buzz, score bubbles float up from players (round/hand/contract points, tricks, captures); real recorded card sounds (Kenney Casino Audio, CC0, in `sfx/`) for flick / slap / riffle / sweep / sort, random take + slight pitch change each time; played cards land with a slap (squash + shadow + sound), tricks and Pasra captures gather into a stack and slide to the winner; hand keeps a fixed overlap (never stretches), dragged cards lean with your movement, bad drops spring back with a wobble, illegal cards wobble, Konkan’s drawn card sits raised and glowing; arc / turn-in-the-air / soft landing / flip / table tilt; round change = sweep face-down into a messy pile → riffle shuffle → deal (your real cards fly in and flip face-up), with riffle/sweep/flick sounds. In all 4 card games | Step 7: speed check on a cheaper phone |
| Installable app (PWA) | 🟡 manifest (any orientation, maskable icons), `sw.js` (network-first, never touches game connections), iPhone full-screen tags, Install button in Settings; phones: card games go full screen + landscape lock (Android), rotate screen (iPhone), setting to turn it off | Install test on a real phone needs the live https site; store apps (Capacitor) later |
| Radio | ✅ 14 live stations in 5 groups, picked by listening to what they play (Kurd1 Radyo, Parzink folklore archive, Radyo Dengbêj, Şivan Perwer, Axa Rojava, Dengê Cûdî, Dengê Qamişlo, Azadî FM, KurdFlix…); Turkish-music station removed | Mute button, current-track info where streams give it |
| Settings | 🟡 language, sound, music, card size, table colour, reduced motion | Card backs, themes, high contrast, privacy (needs accounts) |
| Shop / cosmetics | 🟡 outfits, hair colours | Card backs, tables, frames, previews, equip |
| Admin panel | 🟡 song lists only | Everything else in §24 |

## Open questions for the owner
1. **Bots as a choice.** The brief says bots are never a selectable mode, but Konkan and Pasra have a "Play against bots" button. Keep it, or remove it so bots only fill seats automatically?
2. **Basra vs Pasra.** See the Basra row above.
3. **Database.** Ranks, tokens, tournaments, friends, messages and gifts all need the Neon database (`DATABASE_URL` in Render).
4. **Rules with no reliable source** (Tonj, Mor, Oglan, Bank El-Haz, Shoot It, Tito): I will research each; if the rules can't be confirmed I will ask before building.
