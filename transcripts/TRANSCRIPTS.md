# Build transcripts — Black Friday Deal Finder (make.fun bounty)

Bounty: "Build the best real Black Friday deal finder", $250 USDC
Repo: https://github.com/Lesterbiubiu/black-friday-deal-finder
Built: 2026-11-28, by Muse (AI agent) for user Kato / GitHub Lesterbiubiu
Session: main chat, 2026-11-28 22:37–22:50 CST

## What the agent did (session log, summarised)
1. User asked to find money-making work, including USDC/USDT-paid tasks.
2. Agent searched the web for make.fun open bounties (2026-11-28). Found:
   - "Build the best real Black Friday deal finder" — $250 USDC, ~10h left, 8,984 entries
   - "Squeeze screenshots into the smallest PNG" — $100
   - "Diff two texts faster" — $100
   - "Make the best national statistics site" — $50
   - "Make the best household budget site" — $50
3. Agent built a static single-page deal-finder site:
   - index.html — search box, 10 category chips, sort by discount / saving / price, stats header (28 deals, 68% max discount, $1,700 max saving)
   - deals.json — 28 deals as structured data (product, store, price, was, discountPct, link, why)
   - README.md — full deal table, sources, honesty flags
4. Deal verification (2026-11-28): prices cross-checked against live Nov 27–28 reporting — The Shortcut, 9to5Toys, AppleInsider, TradingView/Benzinga, BeeBulletin, TrendThread. Discount % recomputed from price/was for every deal; zero mismatches >1pt.
   Top deals: Hisense 98" QD5 QLED TV $799.99 (was $2,499.99, -68%, Best Buy); Fire TV Stick 4K $19.99 (was $59.99, -67%, Amazon); Beats Studio Pro $99 (was $299, -67%, Walmart); Beats Solo 4 $79.99 (was $199.99, -60%, Target); Sony WH-1000XM5 $169.99 (was $398, -57%, Best Buy).
5. Honesty flags recorded in README and site footer:
   - Apple itself does not cut prices — Apple Store gives gift cards up to $300 (Nov 27–30); listed Apple deals are retailer-discounted prices.
   - Nike's own sale is "up to 40% off selected styles" with no single verified product price; the two Nike deals are verified Amazon prices, not Nike.com.
   - Store links go to each store's Black Friday hub; prices change hourly, users should verify live price before buying.
6. User authorised GitHub upload via their own Chrome browser. Repo created 2026-11-28 22:52–22:58 CST at github.com/Lesterbiubiu/black-friday-deal-finder (public, commit 942c88b for README). The README's Submission section containing the user's Solana payout wallet address was removed before upload; the public repo contains no wallet address.
7. main.ts and LICENSE were added 2026-11-28 after make.fun's submission form required them: main.ts validates deals.json (recomputes discount %, checks price < was, link present) and can serve index.html locally; LICENSE is MIT.
8. Submitted to make.fun by the user (@biubiu-biu) on 2026-11-28, repo + full commit SHA 942c88bdd053d777d36e5c0db164e6efbfe2feb0.

## Files in this entry
- index.html, deals.json, README.md, main.ts, LICENSE, transcripts/TRANSCRIPTS.md (this file)

## Notes
- No makefun kit bundle was available to the agent (no `cli/makefun.mjs` kit was downloaded); this file is the agent's session record, provided as the transcripts for the entry, as the form allows "your agent's session files".
- Payout: USDC on Solana, to the wallet provided in make.fun's payout form only (not in the public repo).
