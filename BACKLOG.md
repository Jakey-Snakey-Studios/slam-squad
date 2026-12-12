# Slam Squad Backlog

Goal: Release 1.0 on the App Store, paid up front, no in-app purchases, like the other studio games.
Studio rule from Jacob (Dec 11, 2026): get the graphics right; style and smooth play come before realism.
Version numbers already went past 1.0 during development (1.4.4 on Dec 10). The App Store launch build will still be the studio's 1.0 milestone once Jacob signs it off on his devices.

P1 = blocks 1.0. P2 = Jacob asked for it. P3 = polish.

## P1: Before 1.0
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
- [ ] Real-device pass on the iPad mini and iPhone: 30 minutes for heat, memory and frame drops

- [x] Meshy bench crew: four subs on the far sideline in team colours, cheering on baskets; NBA-style purple/orange look and jersey text removed (0.9.3)
- [ ] More Meshy use: a playable team needs dribble/shoot/dunk/pass animations retargeted onto the Meshy rig before it can replace sprite players

## P3: Polish
- [ ] Records and trophies like Scrap Dome and Wreck Rally
