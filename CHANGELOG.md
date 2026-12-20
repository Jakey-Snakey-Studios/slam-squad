# Slam Squad Changelog

## 0.11.0 — 2026-12-20 · PC First
From Jacob's Dec 20 ruling: every game but Scrap Dome is now built and signed off on PC (1920x1080, mouse and keyboard, controller, 60 fps).
- New high PC tier: a computer whose main pointer isn't a touch screen draws the 3D arena at the screen's full sharpness (up to 2x, was capped at 1.5x) and gives the crowd full texture filtering (was 4x). Sprites were already 2048 px sheets and stay as they are. The automatic drop to lower sharpness if frames run slow still applies.
- A computer always starts on keyboard controls with the key guide on screen. Before, a laptop with a touch screen started in touch mode and showed the touch buttons until a key was pressed. Touching the screen during play still switches to the touch buttons.
- How To Play leads with keys and controller buttons; the touch lines only show on touch devices.
- Checked at 1920x1080 and 2560x1440 on the RTX laptop: about 148 fps uncapped at 1080p in a headless test, so the 60 fps cap holds with plenty of headroom. iPad mini, iPad and iPhone keep their tiers unchanged (iPad mini profile checked: same sharpness, touch controls, touch help lines).

## 0.10.1 — 2026-12-20 · Hidden Pointer
Mouse pointer hides once a controller or light gun is used; moving the mouse brings it back.

## 0.10.0 — 2026-12-20 · Controller In Every Menu
From Jacob's Dec 20 request: "Confirm that all games have controller support and are fully mapped."
- The controller now works on every screen, not just on the court: title, team select, the hints question, Timeout, Settings, Music, Credits, How To Play, Career and Locker Room, Trophies, Team Builder, and the quarter and final screens (Next Quarter, Rematch, Menu). The D-pad or left stick moves a glowing frame, A picks, B goes back.
- Start on the title is a real "Press Start": it opens Quick Game. Start on team select tips off. Start still pauses and resumes a game.
- A skips the matchup screen. LB / RB switch tabs in the Team Builder and Trophies. The right stick turns your player in the Team Builder preview and scrolls long lists; Credits scroll with either stick or the D-pad.
- Team Builder: typing names stays on the keyboard, but an empty team or player name now gets the starter name on Save (Vaughan Ballers, Player One, Player Two), so a controller player can always save.
- How To Play had wrong keys and buttons: it now says Shoot J / Z or A, Pass K / X or B, Turbo Shift / Space or any bumper or trigger, Shove L / C or X, and adds Switch (I / V or Y) and Pause.
- The gallery's attract demo (#showcase) ignores the controller completely.

## 0.9.10 — 2026-12-18 · iPad Screen Fit
- On the iPad played from the Home Screen, the game no longer runs past the bottom of the screen. The Home Screen fix from Dec 16 (stretch to the full screen height, made for the iPhone's black strip) now runs on phones only; on the iPad it pushed the bottom controls off the screen and made the HUD jump. Same fix as Crumple Zone 0.9.19, which Jacob confirmed on the iPad.

## 0.9.9 — 2026-12-18 · Lighter Bench Crew
- The four bench players on the far sideline download 43% smaller (2.21 MB to 1.25 MB), so the arena is ready sooner on a slow connection. Their shapes and animations are packed with meshopt; their pictures are byte-for-byte the same, so the team-colour kits are unchanged. Checked by rendering each player idle and cheering before and after: no visible difference.

## 0.9.8 — 2026-12-16 · Home Screen Fix
- Fills the whole iPhone screen when played from the Home Screen. Newer iOS left a black strip along the bottom that could hide bottom buttons; the game now stretches to the full screen height (the fix Storm Talon got on Dec 13, now in every studio game).
- After turning the phone, full-screen layers no longer keep the height from the other way round (which pushed menus and the turn card's message off the screen).
- The Turn Your Phone card clears promptly after you turn the phone, and looks again once the turn settles, so it can't hang around when iOS reports the old screen size for a moment.

## 0.9.7 — 2026-12-12 · Touch Switch Player Button
- Touch: a new Switch button sits above Pass and left of Turbo, so the four buttons make a 2 x 2 cluster in the corner. On defence it hands control to your teammate, the same as Y on a controller or I / V on the keyboard. Before this, touch players only had Control Assist's auto-switch.
- It works with Control Assist on as a manual override: after you switch, auto-switch holds off for 1.2 s so it doesn't flip you straight back.
- With the ball the button is dimmed and does nothing (Pass is right next to it). The Timeout menu's touch map lists it.
- Same court-purple plate as Pass and Turbo, with a two-arrow swap icon. 59 px on the iPhone, 84 px on the iPad mini and iPad.
- A quick tap always counts now (Switch on any device): on a fast screen a frame could pass with no game step and drop the press.
- Where touch areas overlap a little, the closest button takes the tap instead of the first one in the list.
- Checked at iPhone 844×390, iPad mini 1133×744 and iPad 1180×820: no button overlaps another, quick taps and held taps switch on defence, nothing happens with the ball, keyboard I / V unchanged. No errors.
- Jacob signed off the real-device pass (Dec 12): "The ipad testing is all good".

## 0.9.6 — 2026-12-12 · Camera, Control Assist, Controller And Fairer CPU
From Jacob's Dec 12 playtest.
- Camera keeps your player in the picture. It used to follow only the ball, so when the other team grabbed it and ran, you were left off screen. Now it frames the ball and your player together and pulls back up to about 30% when you're far apart, then eases back in. If you're still off screen, a yellow arrow on the screen edge points at you with your player's name.
- Control Assist (new in Settings, on by default):
  - On defence, let go of the stick and your player guards the ball handler between him and the rim. Push roughly toward the handler and you get a gentle pull onto him.
  - Turbo kicks in by itself when the handler has beaten you down the floor, and on an open fast break with the ball.
  - Steals reach a little farther (you lunge at a handler just out of reach) and land a little more often. CPU defenders pick off your passes less.
  - When you're beaten and your teammate is much closer to the ball, control switches to him. With the stick at rest on a loose ball, your player goes for it.
- Xbox controller: A Shoot / Jump / Block, B Pass / Steal, X Shove (Elbows with the ball), Y Switch Player (passes when you have the ball), any bumper or trigger Turbo, Menu or View to pause. The stick has a proper dead zone so small moves are precise, triggers count from a light press, and the controller rumbles on dunks, blocks, elbows and late hits.
- Keyboard: move with WASD or the arrow keys. With WASD use J Shoot, K Pass, L Shove, I Switch; with the arrows use Z Shoot, X Pass, C Shove, V Switch. Shift or Space is Turbo, Esc or P pauses. The Timeout menu shows the full map for keyboard, controller or touch, and the bar at the bottom is shorter.
- CPU on Pro (the default) steals and blocks much less (steal .6 to .36, block reaction .55 to .38) and shoots a touch worse. Rookie is easier too; Legend is unchanged.
- Catch-up (NBA Jam rubber band) now works all game, not just the 4th quarter down 7. It starts at a 3-point gap and grows to full at 12 (sooner in the 4th): the trailing team shoots and runs a little better, and a CPU team in the lead eases off on defence. A trailing CPU team gets a lighter version, so your comebacks stay yours. Settings > Catch-Up Help still turns it off.
- Players: turns are smooth (the sprite pivots over about 0.1 s instead of flipping in one frame), and going between standing, running and dribbling blends instead of popping. Reduce Motion turns both off.
- Bot test (3 games of 3 minutes, simple bot): 0.9.5 Pro finished 56–93 against the bot; 0.9.6 Pro with Control Assist and catch-up finished 70–72.
- Checked at iPad mini 1133×744, iPad 1180×820 and iPhone 844×390 with touch, keyboard and a simulated Xbox controller (move, A, Y switch, rumble), in the 3D arena and the flat fallback. No errors.
## 0.9.5 — 2026-12-12 · Wider Camera
- Jacob (iPad): "camera is way too close and cuts off the court." The game camera was zoomed in 35% past the court fit, so on the iPad mini you saw about a quarter of the court, no rims, and the crowd filled half the screen.
- Zoom now sits just outside the court fit (1.35 to 0.9), and the camera is a little higher (26 to 34 ft, so it looks down about 20° instead of 16°). More floor and less crowd fill the screen, and the 3D arena and sprite players still line up (same change in `arena/arena.js`).
- The camera leads further toward the rim you're attacking (30% to 45% of the way), and can slide 13 ft past the baseline instead of 9, so the backboard isn't pinned to the screen edge.
- Checked at iPad mini 1133×744 and 1133×690, iPad 1180×820 and iPhone 844×390 with touch, in play, the flat fallback and the Showcase demo. No errors.
## 0.9.4 — 2026-12-12 · Records And Trophies
- New Trophies button on the title screen (with a badge when trophies are ready). It opens Records And Trophies, built the same way as Scrap Dome's and Wreck Rally's:
  - Trophies: 26 goals you reach just by playing (wins, points, dunks, threes, alley-oops, catching fire, steals, blocks, shoves, a 15-point blowout, a 25-point player game, a 5-game win streak, beating all 8 teams, a win on Legend, a Level 5 Career player, championships, 5 hours played). Each pays 1 to 3 Skill Points to both Career players when you claim it. With no Career team yet, the points are saved and handed over when you build one.
  - Records: lifetime stats from every Quick and Career game, play time, bests (most points, best player game, biggest win, best win streak) and a Beat Every Team checklist in team colours.
- After every game the results screen shows new bests, win streaks and trophies you just earned, or how close you are to the next one.
- Fix: starting a Career game right after opening the game could hang on the loading screen (your team was only set up after the matchup screen needed it).
- Flat fallback players (when a device can't run the 3D arena, or `?flat`): the beard now follows the jaw like the rendered players, with sideburns, a moustache, clear lips and a darker underside. It is no longer the old oval.
- Title record line now says "1 Win" and "1 Loss" in the singular.
## 0.9.3 — 2026-12-12 · Bench Crew
- The empty far sideline now has a bench crew: four 3D subs (made with Meshy, rigged and animated) stand in front of the ad boards, two for each team, in front of their team's half. Their kits take the two teams' colours every game, and the jersey prints, numbers and the old purple-and-orange look from the source models are gone, so they read as Slam Squad originals.
- They idle and turn to follow the ball, and the scoring team's subs jump and celebrate after every basket.
- Built light for the iPad mini: about 3,300 triangles each, one 512 px texture each (no normal maps at that size), simple shading, and only the two moves they use are shipped (about 0.5 MB per player). Add `?nobench` to the link to turn them off for testing.
- Performance check (iPad mini profile, CPU-vs-CPU attract game): draw calls 24 to 28, triangles 19.5k to 32.7k, about 5.6 MB more texture memory, frame time within 6% in the software-rendered test.
## 0.9.2 — 2026-12-12 · Real Beards And Softer Shadows
- Beards (Jacob's note: "weird beard"): the beard was painted below a straight line across the face, so it read as a dark mask with a hard edge under the eyes and a skin-coloured box over the nose. It is now a short boxed beard that follows the face: sideburns run down from the hairline in front of the ears, the cheek line slopes down to a moustache over the top lip, the lips stay clear, the edges are soft and stubbly, it fades on the neck and is a little darker under the chin. Blond beards are a shade darker than the hair so they don't look like a yellow mask.
- All 8 bearded players are re-rendered with the new beard (Luca Ferraro, Owen Mercer, Marco Reyes, Jabari Stone, Bo Whitaker, Isaiah Grant, Hank Kowalski, Chris Duval), and their team select pictures match. Custom players with a beard get it the next time their team is rendered.
- Player shadows: the flat grey oval under each player is now a soft shadow with a darker contact patch where the feet meet the floor, which fades as the player jumps. Drawn from one small cached picture, so it costs nothing on the iPad.
- Performance check on the iPad mini profile (Dec 12): 24 draw calls, about 20k triangles and 7 MB of script memory, far inside the studio budget (150 draw calls). The 3D crowd is already one painted sprite sheet (1 draw for every fan, 1 for the seats).
## 0.9.1 — 2026-12-11 · Wider View On 4:3 iPads And Store Screenshots
- Squarer screens (4:3 iPads such as the 13 inch iPad) pull the camera back so they see as much of the court side to side as a 3:2 screen, instead of cutting the player with the ball off the edge. The iPad mini, iPhones and laptops look the same as before.
- App Store screenshots made at the exact sizes Apple asks for, iPhone 6.9 inch (2868 x 1320) and iPad 13 inch (2752 x 2064), landscape: title, in-game with the touch buttons, action and team select. They are in app/store/screens.
## 0.9.0 — 2026-12-11 · Fans In Everyday Clothes
- Version numbers restart at 0.9.x, and the game stays in 0.9.x until Jacob says it is ready for 1.0. This release follows 1.5.3; the title screen, the app package and the iPhone/iPad app now all say 0.9.0.
- Crowd (3D arena): the fans wore wrestling singlets. They are re-rendered from the 3D builder in T-shirts and long-sleeved tops with jeans, black, grey or khaki trousers and sneakers, look up at the court instead of down at their laps, and raise both arms when they cheer.
- The 3D player builder can render a seated fan (`fan()`), so the crowd can be re-rendered on any computer with 3D graphics.
## 1.5.3 — 2026-12-11 · New Hair For Every Player
- All 16 players are re-rendered with the new hair: the afros are lumpy clumps instead of smooth domes, the hi-tops are flat-topped blocks that start at the hairline, and long hair falls to the shoulders instead of sitting like a helmet. The team select pictures match.
- Bo Whitaker's hair is a darker auburn, so it no longer blends into his skin.
- The 3D player test (`?p3d`) now uses the same jersey trim, sneaker and headband colours as the sprites.
## 1.5.2 — 2026-12-11 · Crowd And Hair
- Crowd (flat court, used when a device can't run the 3D arena): redrawn as a packed, shaded crowd with no gaps and no dark bars across the rows. Fans have shoulders, shading, caps, beanies, afros and long hair, and the cheer frame has arms up and clapping.
- Crowd (3D arena): fans now sit at the front of their seat so the seat back no longer cuts a dark band across them, and fewer seats are empty.
- Hair (3D player builder): the afro is lumpy clumps instead of a smooth dome, the hi-top is a flat-topped block that starts at the hairline, and long hair is locks that fall to the shoulders instead of a shell around the head. This shows in the 3D player test (`?p3d`) and in custom players. The built-in players' sprite sheets still have the old hair until they are re-rendered on a computer with 3D graphics.
## 1.5.1 — 2026-12-11 · iPad Fit And App Icon
- iPad: menus (Settings, Pause, How To Play, Credits, Pick Music), the title buttons, team select labels, player name tags, the key map and the matchup screen are bigger on iPad-size screens, so they no longer look phone-sized on the iPad mini.
- Graphics memory: only the four players in the current game stay loaded. Before, every team you played kept its sprite sheets (about 14 MB each) until you closed the game, which could pass the iPad mini's limit after a few games.
- New app icon and launch screen in the game's own Slam Squad lettering and rendered flames, at full App Store size (1024 px icon). The web icons match.
## 1.5.0 — 2026-12-11 · Credits And App Store Kit
- New Credits page (Settings > Credits): every music track and its maker, the player bodies and animations, the court, sounds, fonts and the announcer voice. The App Store needs this because the music is CC BY.
- The version shows on the Credits page.
- Slam Squad now has its own iPhone and iPad app project (in the app folder), set up like Scrap Dome's and Wreck Rally's: bundle ID com.jakeysnakeystudios.slamsquad, landscape only, works offline, with a cloud build file that sends it to TestFlight.
- The App Store listing text is written, and the game has a privacy page: it collects nothing.
- In the app, haptics use the iPhone's own vibration engine.

## 1.4.4 — 2026-12-10
- 3D test (`?p3d`), from Review 3: fire on 3D players moved into the 3D scene (glowing flame cards behind and in front of the body, depth-tested), so the player is no longer hidden inside his own flames; flames are bigger.

## 1.4.3 — 2026-12-10
- 3D player test (only with `?p3d` on the link), take two: all four players are the game's own players (same bodies, faces, hair, jerseys and big heads) built live in 3D and posed every frame from the animation library instead of baked frames. Real depth between players, arena lighting with a soft face light, smooth loops, the ball follows the real hand, shadows sit under the hips. About 0.4 ms per player per frame. The Leonard test is removed. The normal game is unchanged.

## 1.4.1 — 2026-12-10
- Ball handling, tuned from the Mixamo dribble mocap: the running dribble is locked to the arm (the ball leaves and returns at the hand's low point), the bounce is fastest at the floor and slowest in the hand, and the standing dribble slows to about 1.8 a second.

## 1.4.0 — 2026-12-10 · Review 1 Fixes
- Call A Play cards removed: no more pausing. NBA Jam style, your teammate cuts on his own; hold Turbo and pass to him near the rim for the alley-oop.
- Tighter arcade camera: about 35% closer, rides up and down the floor with the play, keeps the ball in the middle of the screen, and keeps the rim clear of the scoreboard.
- Made shots are pulled in over the last third of the flight and drop straight through the centre of the rim: no more ball jumping to the net.
- New fire: a rendered, looping 32-frame flame (no more drawn circles). Players on fire burn in layers; the ball trail, footsteps and rim bursts use the same flame.
- The loose-ball glow pulses smoothly instead of strobing.

## 1.3.5 — 2026-12-10
- Crowd flicker fixed: removed the random white strobe on a set of fans, fans now switch between sitting and cheering in steps instead of flipping frame to frame, and every fan in the atlas has a transparent gutter so neighbours no longer bleed in as the camera moves.

## 1.3.4 — 2026-12-10
- Mid-air knockdowns: a player hit in the air (a late hit on a dunker, a shove on a jumper) recoils, gets flung back with his legs kicked up, slams down arms-and-knee-up with a small bounce and a camera bump, then settles flat over his shadow. He no longer hangs upright in the air like a plank.

## 1.3.3 — 2026-12-10
- Knockdowns: when a player hits the floor, the shadow stretches the full length of the body and tilts with it (fitted to the bottom of each lying-down frame), instead of a small oval under the knees.

## 1.3.2 — 2026-12-10
- Shadows follow the players: each sprite frame's feet and body were measured, so the shadow sits under the planted foot when running and under the body in mid-stride, jumps and dunks (it used to stay fixed at the body origin and slide off the feet on every stride). The player ring moves with it.

## 1.3.1 — 2026-12-10
- Visual Editor pass: short callouts (Screen!, Late Hit tip, Play Works!) sit on a dark plate below the ad boards so they're readable; the play card auto-picks after 3.5 s instead of 4.5 s.
- Test hook for frame-exact recording (`__rr.frameStep`).

## 1.3.0 — 2026-12-10 · The Blitz Update
- Call A Play: every time you inbound, pick Alley-Oop, Pick And Roll, Iso Drive or Kick-Out Three (tap a card or press 1–4). Your teammate runs it; score with it for full turbo. The CPU calls its own plays too.
- Late Hits: right after a basket, Turbo + Pass flattens the scorer. No flags, no fouls, and the CPU will do it to you.
- Dunk Cam: big turbo, alley-oop and on-fire dunks go to slow motion and push in on the dunker.
- Matchup screen before every tip-off with each player's Speed, Three, Dunk and Defense.
- Title screen flashes Press Start; new Arcade Screen setting (scanlines and glow).
- Settings: Play Calls, Late Hits and Arcade Screen can each be turned off. Settings fits on phone screens.
