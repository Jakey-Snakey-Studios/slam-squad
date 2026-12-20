# Slam Squad Backlog

Target device (Jacob, Dec 20, 2026): **PC first.** Build, tune and sign off on the RTX laptop in a desktop browser (1920x1080, mouse and keyboard, controller where the game has one, 60 fps cap). The iPad mini is no longer the target or the release gate: keep touch play working where it exists, but never trade PC quality for it. Only Scrap Dome stays iPad mini first.

Goal: Release 1.0 on the App Store, paid up front, no in-app purchases, like the other studio games.
Studio rule from Jacob (Dec 11, 2026): get the graphics right; style and smooth play come before realism.
Version numbers already went past 1.0 during development (1.4.4 on Dec 10). The App Store launch build will still be the studio's 1.0 milestone once Jacob signs it off on his devices.

P1 = blocks 1.0. P2 = Jacob asked for it. P3 = polish.

## P1: Before 1.0
- [x] Camera loses your player when the other team breaks away (Jacob, Dec 12): frames you and the ball, pulls back, off-screen arrow — 0.9.6
- [x] More assistive controls (Jacob, Dec 12): Control Assist (auto-guard, auto turbo, easier steals, auto-switch) — 0.9.6
- [x] Xbox controller feel and Y button; keyboard arrows and a cleaner layout; Timeout key map (Jacob, Dec 12) — 0.9.6
- [x] CPU too hard and not NBA Jam-like (Jacob, Dec 12): lower Pro steal/block, catch-up all game — 0.9.6
- [x] Smoother player animation (Jacob, Dec 12): smooth turns and pose blends — 0.9.6
- [ ] Player textures and animation, the rest of Jacob's Dec 12 note: sharper, smoother sprites need a re-render of the sheets (more in-between frames, 2x for tablets) on a computer with 3D graphics, or the move to live 3D players (`?p3d`). Needs Jacob's call on `?p3d` first
- [x] PC-first pass (Jacob, Dec 20): high PC tier (full arena sharpness, full crowd texture filtering), computer starts on keyboard with key guide, How To Play leads with keys, layout checked at 1920x1080 and 2560x1440; touch tiers unchanged — 0.11.0
- [x] Controller in every menu (Jacob, Dec 20: "Confirm that all games have controller support and are fully mapped"): Studio Pad Kit on all screens, Start starts, How To Play fixed — 0.10.0
- [ ] Jacob: check the menus with a real Xbox or PlayStation controller (not testable here); note that browsers only start sound after a tap, click or key, so a pad-only start may be silent until then
- [x] Touch: a Switch Player button (touch players get auto-switch only for now) — 0.9.7
- [x] Camera way too close, cuts off the court (Jacob, Dec 12, iPad): wider zoom, slightly higher camera, leads toward the rim — 0.9.5
- [x] In-game Credits page (Settings > Credits) with every CC BY music track and the announcer voice — 1.5.0
- [x] Version shown in the game (Credits page) — 1.5.0
- [x] App Store kit: Capacitor project `com.jakeysnakeystudios.slamsquad`, copy script, codemagic.yaml, listing, privacy page — 1.5.0
- [ ] Jacob's call on the 3D player test (`?p3d` on the link): keep the sprite players, or switch the game to the live 3D players
- [x] Crowd: no dark bands across the fans, packed flat-court crowd (1.5.2)
- [x] Re-render the 16 built-in players' sprite sheets with the new afro, hi-top and long hair (1.5.3)
- [x] 3D crowd in everyday clothes instead of wrestling singlets (0.9.0)
- [x] Beard looked like a mask with a hard edge (Jacob, Dec 12): beard follows the jaw, 8 bearded players re-rendered (0.9.2)
- [x] Soft contact shadows under the players (0.9.2)
- [ ] Sharper player sprites on tablets: frames are drawn about 1.6x their rendered size on the iPad mini. A 2x sheet is about 56 MB per player (4 in a game), so only worth it with a smaller frame set or per-device sheets
- [x] App Store screenshots (iPhone 6.9 inch and iPad 13 inch, landscape), in app/store/screens (0.9.1)
- [x] App icon at full 1024 px and a proper launch screen — 1.5.1
- [x] iPad mini fit: menus and small text sized for an iPad — 1.5.1
- [x] Graphics memory: free the sprite sheets of teams not in the current game — 1.5.1
- [ ] Jacob: create the app in App Store Connect, put its Apple ID in codemagic.yaml, run the first TestFlight build, pick the price tier
- [x] Real-device pass on the iPad mini and iPhone: 30 minutes for heat, memory and frame drops. Jacob, Dec 12, 2026: "The ipad testing is all good"

- [x] Meshy bench crew: four subs on the far sideline in team colours, cheering on baskets; NBA-style purple/orange look and jersey text removed (0.9.3)
- [ ] More Meshy use: a playable team needs dribble/shoot/dunk/pass animations retargeted onto the Meshy rig before it can replace sprite players

## P3: Polish
- [x] Records and trophies like Scrap Dome and Wreck Rally (0.9.4)
- [x] Flat fallback player beard follows the jaw (0.9.4)
- [x] Career game hung on loading after a fresh launch (0.9.4)

## Proposals (Jacob To Decide)
- **Secret Players (NBA Jam style):** big trophies (Every Gym, Legend Slayer, Champions, Dynasty) each unlock a hidden player or team for Quick Game, shown as a locked "?" card in team select. This is the strongest "one more game" hook in arcade sports games, much more than stat points. Size: medium. 2 to 4 new sprite sheets (Meshy or builder renders), unlock flags and a select-screen slot. Needs Jacob's pick of who the secret players are.
- **Initials And Rivalry Records:** enter 3 initials per family player (Jacob, Jakey, Nicky) so each has separate records, a head-to-head record and a "Beat Every Team" grid on the same iPad, like NBA Jam and Blitz kept records under your initials. Size: medium. The records data already supports it; the work is a profile picker and per-profile saves.
- **Tournament Ladder Mode:** a Quick Game ladder that steps through all 8 teams in a row with rising difficulty, and a gold trophy when you clear it with no losses. It gives Quick Game its own long goal apart from Career. Size: small to medium.
