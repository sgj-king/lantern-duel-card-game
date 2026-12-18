# lantern-duel-card-game
[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/sgj-king/lantern-duel-card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/sgj-king/lantern-duel-card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Lantern Duel** — an original open-hand card game for the night festival. Nine
lanterns are lit one by one, each of a single suit (Moon, Star, Wave, Flame)
and worth glow points. You and the Rival each hold five cards, face up, so
every round is a read: strike, bait, or save your big cards for the lantern
that matters.

## How to play

- Each round a lantern of one suit is lit. Play a card against it; the Rival
  answers with a card of its own. Higher power claims the lantern and its
  glow points. A tie splits the lantern, +1 glow each.
- **Suit match +3:** a card matching the lantern's suit strikes 3 harder.
  The ⚡ badge on each of your cards shows its power against this lantern.
- **Kindled +2:** play the same suit twice in a row and the second card
  burns 2 hotter — sequencing your hand is half the game.
- **Wild 6** matches every suit (and keeps a kindled streak alive).
- **Swap:** once per match you may swap your selected card for a fresh draw.
- The Rival reads the table too: it takes lanterns with its cheapest winning
  card, sheds junk on cheap lanterns, and saves suit-matches for the big
  lanterns still to come. Both hands are face up — bait its 9s onto 2-glow
  lanterns, then sweep the finale.
- Most glow after nine lanterns (or an uncatchable lead) wins the festival.

Controls: click a card to select it, click again (or **Play card**) to play.
Keyboard: `1`–`5` or `←`/`→` pick, `Enter` plays, `S` swaps, `N` new match,
`M` mutes the WebAudio chimes.

## Run it

The game is one self-contained static file — no build step, no network, no
external assets. Serve `game/` with any static server and open it in desktop
Chrome:

```sh
npx serve game        # or: python3 -m http.server -d game
```

`main.ts` is the make.fun hand-in program: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored library in `vendor/makefun-game.ts`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entered on make.fun: https://make.fun/bounty/best-card-game-20261218-0000
