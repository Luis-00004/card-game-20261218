# Suit Thief

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/c/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Luis-00004/card-game-20261218/rank.svg)](https://make.fun/c/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Luis-00004/card-game-20261218/reward.svg)](https://make.fun/c/best-card-game-20261218-0000)

**Steal the suit. Wear the mask. Empty the vault.**

Entered in the make.fun [Best Card Game](https://make.fun/bounty/best-card-game-20261218-0000) bounty.

Suit Thief is a steal-draft card duel against the Vault Keeper. There is no
mana and no hand of your own to build in private — every turn starts by taking
a card *away from your opponent*.

## How to play

1. **STEAL 1** — the Keeper's vault shows 3 face-up cards. You must steal one
   into your hand. He loses it, and its suit becomes your **MASK** for the turn.
   (The just-stolen card is playable next turn.)
2. **PLAY up to 2** cards from your hand. Cards matching your Mask suit hit
   **×2** (the badge on the card shows the math). Playing a same-suit pair is a
   **Stolen Set: +4 damage**.
3. **The Keeper answers** by playing the 2 vault cards you left him — damage
   suits hit you (vault-charged), Coins heal him, Keys shield him. Then the
   vault refills, you draw 1, and you steal again.

Drop the Keeper to 0 HP before he drops you (you: 30 HP).

### The four suits

| Suit | Effect |
| --- | --- |
| **Daggers** (crimson) | Damage equal to value |
| **Masks** (violet) | Damage equal to value |
| **Coins** (teal) | Heal half value (full value when masked) |
| **Keys** (gold) | Shield equal to value (absorbs Keeper damage) |

### Controls

- **Mouse:** click a vault card to steal, click hand cards to play, END TURN button.
- **Keyboard:** `1`–`3` steal, `1`–`9` or `←`/`→` + `Enter` play, `Space` ends the turn.
- **Difficulty** on the title screen: Casual (Keeper 28 HP), Keeper (34 HP),
  Master (42 HP, harder vault charge).

## Running it

The game is a single static file with no network requests and no build step:

```sh
# any static server works, e.g.
python3 -m http.server -d game 8080
# then open http://localhost:8080
```

To produce the make.fun dossier locally (Node 22.18+):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the whole game (inline CSS/JS, WebAudio bleeps, animations)
- `screenshots/` — real renders: table (cover), title, win, loss
- `main.ts` — copies `game/` + `screenshots/` to the output dir, writes `dossier.json`
- `vendor/makefun-game.ts` — make.fun kit library, copied unchanged

## License

MIT — see [LICENSE](LICENSE).
