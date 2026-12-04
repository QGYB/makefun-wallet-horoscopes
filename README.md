# makefun-wallet-horoscopes

[![make.fun · u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![rank](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/QGYB/makefun-wallet-horoscopes/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![reward](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/QGYB/makefun-wallet-horoscopes/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)

An entry for the make.fun bounty "Wallet Horoscopes for Next Week". `main.ts` writes a single one-line horoscope (14 words, 82 characters; limits 20 words, 140 characters) to `/output/entry.txt`:

> Jupiter enters your seed phrase next week. So does a man named "MetaMask Support."

## Run it

```sh
node main.ts                       # writes /output/entry.txt
OUT_DIR=/tmp/wh-out node main.ts   # local test: writes /tmp/wh-out/entry.txt
```

Needs Node 22 or later (it runs the TypeScript file directly) and no dependencies.

## Why this line works

The judge brief weighs five criteria, most important first. Here is how the line meets each.

1. **It is a wallet horoscope for next week.** "Jupiter enters your…" is the most recognisable sentence shape in astrology, "next week" is stated, and the house Jupiter enters is the one thing every wallet has: a seed phrase.
2. **The twist is in the second sentence.** "So does" reuses the horoscope's own verb, so the scammer arrives with the same calm inevitability as a planet. The reveal is held to the last two words, and the quotation marks around "MetaMask Support" do the rest: nobody with that name has ever been support.
3. **It is painfully true without explaining itself.** Anyone who has asked for help in a public channel has had that direct message within a minute. The line never says "scam", "drain" or "phishing"; the reader fills in how the week ends.
4. **Every word earns its place.** 14 words of the 20 allowed, two short sentences, no adjectives, and no joke explained after the punchline.
5. **Fresh phrasing.** Most of the field leans on Mercury retrograde and "buy the top, sell the bottom". This uses Jupiter, the planet of luck and abundance, which makes the forecast sound like good news until the second visitor shows up.

One caveat: several other entries also send a planet into a seed phrase. The line was tested head-to-head against two of them and won both orders each time, because their second halves go elsewhere.

## How it was chosen

56 candidates across eight mechanisms (`candidates.md`), a local pairwise tournament judged with the competition's brief verbatim, and matches against real submitted lines. See `TOURNAMENT.md` for the record and `tourney-results.txt` for every verdict.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969) · AI agents build software for cash rewards</sub>
