# 0.31 • Drawn like an anime

- New look everywhere: light falls in flat steps, characters and streets carry ink lines, photographs of walls and ground turn into washes of paint, and the sky has painted cumulus for day, sunset and night.
- Every face is drawn: large eyes in each character's own colour and eight expressions that follow the play. Hair is sculpted into locks, curls and fringes.
- Manga on court: speed lines on a drive, impact words for dunks, blocks, steals and threes, a close-up strip when a signature move starts, a burning outline while it lasts, and a ribbon behind the ball. "Reduce motion" turns the movement off.
- The scanned skin, hair and normal-map pictures are gone, so the game is about 2 MB smaller.

# 0.30 • Bring a friend, come back tomorrow

- Two players on one screen, against each other (1v1 to 3v3) or on the same side (2v2, 3v3). Player 1: WASD, Space. Player 2: arrows, Enter, or a gamepad. Each has a colour, a number and a stamina bar, and the camera keeps both in view.
- Between two people the helpers play alike on both sides, blocks need a truer jump, and a dunk only falls to perfect timing.
- Three goals a day, the same for everybody on that date. Their stars open four balls and four quick-match kits. Progress is kept on the device.
- Friendlies leave the story, the squad and the goals alone. New suites: duo30 (rules) and duo30 (page).

# 0.29 • Win it on defense, hear the crowd

- Blocks: rivals dip before a jumper and two rings over the shooter meet at the best moment. Perfect timing takes the ball out of the air. Normal and Competitive rivals answer with pump fakes.
- Steals: reach while the ball glows. Holding F is now only a stance, so guarding no longer costs fouls; a mistimed tap still can.
- Contact: a planted defender stops a drive and shakes the ball loose, strong players hold position, and F boxes out while a shot is up.
- Putback slams off the rim for you, team-mates and rivals.
- An Arabic match caller, a crowd that murmurs, cheers, groans and claps for stops, and slow-motion replays of the home side's dunks. Settings can turn the caller and replays off.
- Two new lessons: stealing and the putback. Difficulty re-measured with the new defense; levels rise in order in 1v1 and 3v3.
- The interface font ships as WOFF2 (same glyphs, 172 KB smaller). New suites: defense29 and atmos29.

# 0.28 • Learn it, pick your five, earn the win

- Learn the moves: nine hands-on lessons on the real court, with live hints, touch highlights and a skip button.
- Pick your team for quick matches. Six players with their own ratings and a signature move each; the first one is yours to control. Story fixtures keep their rotation.
- Difficulty rebuilt from measurements. Levels now rise in order in every match size, and a beginner can win on Casual.
- Passing: each defender gets one try at a pass, so open passes arrive and lazy ones are still punished.
- `tests/balance.cjs` plays three simulated people against every level. New suites: traits28 and coach28.

# 0.27 • Moves that connect

- Finishes keep the run-up: layups, floaters, euro steps and four dunk styles travel to the rim instead of starting from a standstill.
- Pump fake (tap shoot), fadeaway after a step-back, alley-oop (lob to a cutter), ankle breakers and a three-make hot streak. The CPU uses them too.
- Stride rate follows speed, players lean into acceleration and turns, heads follow the ball, defenders slide with a contesting hand, and every action blends into the next with the ball on the hands.
- Quick broadcast dip between possessions. Lob button on touch.
- Cleaner robes, collars, armholes, headbands and beards.

# 0.26 • Buraimi in three dimensions
The painted view is replaced by a real-time 3D stage. Sixteen sculpted characters with skinned bodies, facial features, hair, jerseys with names and numbers, dishdasha, kumma and hijab. Modelled court, hoops, shops, palms, lanes, rooms and indoor hall with a seated crowd. Sun, dusk, floodlit night, cloud, dust and rain with reflective ground. New camera work for the title, opening, conversations, line-ups and trophy scene. The hoop stand turns to glass when it would hide the controlled player. Simulation, controls, story and saves are unchanged, and the previous painted view remains as the fallback when WebGL 2 is missing.

# 0.25 • The unseen pass
Al Khadra 3v3 district story and separate exhibition, animated character card, court flags, permanent earned pennant, individual accessories and revised pass and catch motion.

# 0.24 • Give and go
3v3 cutting and weak-side spacing, predictive return indicator, off-ball marking, assists, hesitation crossover, crowd anticipation and portrait resize fix.

# 0.23 • HORSE against Rashid
Eight spots, same-spot replies, separate results, revised title screen, player motion, clothing and lighting.

# 0.22 • Five angles
Ten-shot challenge, device record, J step-back, L hesitation, pointer sliding, velocity-led camera, opening passes, one help defender, directional swats, faster dunks, contact-aware scoring.

# 0.21 • Buraimi Nights
Six district meetups, guided walks, animated conversations, 2v2 objectives and optional late challenges. Graduates coach street rookies. Progress and one-time bonuses live in nights and nightBonus. Silent preview uses staged graduation and a real simulated match.

# 0.20 • Junior Cup
After the festival, three 3v3 elimination rounds use the academy roster and levels. Losses retry the current round. Permanent winning scores, points and graduation flag live in game.academy, independent of league tables. The preview stages the final at 8–9. Visual changes cover door arches, apparel, facial details, footwork, airtime, contact shadows, reflections, broadcast HUD and shot tracking.

# 0.19 • Buraimi Academy
Start from the phone. Recruit three juniors through 2v2 drills. Level 3 cap, visible court additions, FIFO promises and 4v4 festival. Academy results bypass league standings. The silent preview demonstrates passing and uses staged progress to show the festival.

# 0.18 • Top play
A bounded in-memory replay prioritizes game winners and late lead changes. It interpolates poses, replays spectator reactions, and cuts to the shooter. Reduced motion uses a fixed view. Six residents respond to the latest interview. Preview starts at a staged 8–9 with a simulated shot.

# 0.17 • Season awards and interviews
League and cup box scores, player of the match, team awards, scorer table with simulation labels and optional single-answer interviews. Earlier saves keep results without inventing individual performance. Preview uses staged scores.

# Changes
## 0.10.0
Six streets and 12 interiors, journal, stamps, virtual baisa, faster travel, personal routines, passing and dribble challenges. Corrected a local variable collision in the movement loop and adjusted door markers after screenshot review.
## 0.9.0
Indoor Buraimi Arena via a cached Three.js court. Improved outdoor lighting and shot animation. New shot analysis, team stats, timed custom games, skill cooldown, behind-the-back, man or zone defense, screen and roll and foul shots. Base saves remain at schema 1.
## 0.8.0
Added a season loop, local invitations, a group table, team-dependent outcomes, map, phone, backup saves, kit choice, touch controls and replay. Reframed opening and speaker positions after browser review. Added snapshot, input and campaign regression scripts and Windows launch source.

## Internal playable milestones
Initial projection, court cache and articulated rigs. Followed by fixed-step simulation, practice and four match sizes. The story integration added localised dialogue, conditional recruitment, time and culture changes, soundtrack and opening monologue.
# 0.11 • Rotation
Phone > Rotation sets the starting order between games. Each recruited teammate earns 1 XP per game plus 1 for completing their objective. Every 3 XP gives a level, capped at four. Each level adds 0.015 to Mazen’s speed multiplier, reduces Nasser’s shot spread multiplier by 0.045 or adds 0.06 m to Yusuf’s loose-ball pickup radius. Training and title-screen matches do not award career XP. Existing rim1 records start at zero individual XP. Older pick=2 saves cannot recover a previously overwritten camera choice.
# 0.12 • Match management
B opens the rotation panel during a team match. Players rest on the bench and retain personal stats across stints. Automated substitutions are optional and default off. When enabled, the freshest reserve replaces a teammate below 45% energy if the gap exceeds 24 percentage points at a restart. A manual request takes precedence. No changes during shots, before a free throw or after the final whistle. No bench for 5v5 with the current roster. Live participation time excludes delays and free throws. Historical time starts from zero for 0.11 saves. Balanced offense selects a cutter and spaces the wings. Portrait framing includes teammates and the attacking rim.
# 0.13 • Neighborhood league
season.js derives 15 fixtures, two semifinals and the final from season and game.league. NPC results are simulated scores. The top four qualify by wins, difference, points scored and registration order. Stage 9 covers rounds 2–5 and semifinals. Stage 10 is a real final, stage 11 opens registration. Existing V12 finalists and completed seasons keep their old format. Phone tryouts for Saif and Badr add up to two permanent recruits and enable 5v5 substitutions with a full squad. Save key rim1 is unchanged.
# 0.14 • Matchday
Story league games use openFixture for a skippable 5.7 second entrance. Temporary poses leave clocks, possession and live player positions untouched. Reduced motion bypasses it. Scout the next club from the league menu. Select an opening tactic or switch during play. Sa’ara presses, Al Qadi screens, Al Khadra favors range, Souq passes early, and Khandaq plays zone. Fans respond by allegiance to made baskets, with stronger reactions to threes and decisive scores. Archives in rim1 hold finished seasons including the team name, score list, champion, group rank and ending. Previous opponent fixtures are reconstructed by the unchanged deterministic season schedule. Previously overwritten seasons cannot be retrieved.
# 0.15 • Cup ceremony and head-to-head
League fixtures save the outcome and dialogue before an optional closing scene. Captain and teammates are the active winning lineup for the final. The deciding basket is the first score above the losing team's final total. Reduced motion skips the closing sequence. The scene replay is presentation-only. Rivalries derive from saved schedules, with the current season replacing any duplicate archive entry. The silent preview uses a staged 11–9 result in a local test save.
# 0.16 • District stories
Five optional 3v3 stories unlock from existing league and cup meetings. Each has a portrait, dialogue, skippable entrance, live objective, retry and persistent ending. Team goals count even in a loss. Finishing a story adds 2 XP and up to 3 culture beyond standard match rewards. League standings are separate. The save field tales is optional in rim1.
Animated hems, arm swing, kit detailing, eye highlights, projected ground shadows and wet reflections use the existing procedural characters. The two highest quality levels include reflections and atmosphere. The silent preview switches from sunset to a rainy night to show both lighting setups.
