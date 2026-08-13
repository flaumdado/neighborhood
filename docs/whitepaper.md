# Neighborhood Whitepaper

> **THE PAPER** · not a TED talk · not financial advice  
> **Chain:** Robinhood Chain (EVM L2) · **Currency:** $NBR (at launch)  
> **Tagline:** The family of memes that never forgets.

---

## 0. One sentence

Neighborhood is an on-chain **meme archive district**: culture gets a house, a receipt, and a job — not just a ticker and a chart.

---

## 1. The problem

Memes are the native language of the internet.

They also:

- get **deleted**, reuploaded, and stripped of context
- spawn infinite copies with **zero provenance**
- become coins that forget the culture that made them loud
- leave **original creators** unpaid while timelines farm engagement

Feeds forget. Screenshots rot. “Official” is whoever yelled loudest last week.

**Neighborhood’s bet:** culture deserves a permanent address — with receipts.

---

## 2. The idea

Imagine a **neighborhood** where every major meme-bloodline gets a **house**.

Inside each house live **relics** — official exhibit cards of that meme in the archive.

The district runs on **$NBR**.

You enter with a **wallet** (your passport).

Without a wallet, the site is a billboard.  
With a wallet, you can become a neighbor.

```
ARCHIVE (the whole district)
 └── HOUSE (one meme bloodline: DOGE, PEPE, NYAN…)
      └── RELICS (hashed exhibits / NFTs you can hold)
```

---

## 3. Core objects

### Archive
The full collection. The city. Everything Neighborhood remembers on purpose.

### Meme House
A wing of the archive for **one** meme lineage.  
Not “a random JPEG folder” — a named bloodline with stake weight, skyline height, and family-tree links.

### Relic
An on-chain exhibit:

- media + metadata
- **content hash** (fingerprint of the file)
- house ID
- rarity tier (Genesis / Legendary / Rare / Classic…)
- Ronte status (did it pass the sniff test?)

You don’t “upload memes into Google Drive.”  
The **team/admin** settles culture into the archive; neighbors **mint / pack / claim** what was opened.

### Ronte
Originality sniff test.

Before a meme gets a full **house key**, Neighborhood traces earliest-known source evidence and attests it.  
Not “UN court of memes.”  
**Public, checkable provenance** you can challenge later.

### $NBR
Neighborhood currency. Utility first. Supply later (TBA).

Jobs at launch:

- **Stake** on meme houses → grow the skyline
- **Vote** what gets archived / how treasury moves
- **Reward** creators when relics circulate (split TBA)

### Skyline
The visible flex of the district: houses grow taller as neighbors park belief ($NBR) on them.

### DAO
Holders help steer the district once rails are live — which memes get keys, what Wave N prioritizes, how rules evolve.

Early days: **team/admin settles.**  
Grown days: **Ronte + DAO** share the steering wheel.

---

## 4. How a meme gets “moved in”

1. Curate the exhibit (file, name, year, rarity, source links)
2. Compute **content hash**
3. Publish metadata (IPFS / Arweave / pinned host — implementation detail)
4. Admin settles house + relic template on-chain
5. Ronte attestation (`draft → attested`) when evidence is ready
6. Open a **drop window** (allowlist mint, public mint, or Ronte Pack)
7. Neighbors connect wallet → claim / open packs → relics land on addresses

**Proof of link to the “original” meme** is a stack, not a miracle:

| Layer | What it proves |
|-------|----------------|
| Content hash | File wasn’t swapped after settlement |
| Evidence links | Public claim of earliest-known source |
| Curator attestation | Official Neighborhood position after review |
| Challenge / DAO | System can be wrong and correct course |
| Creator link (rare) | Strongest social proof when available |

---

## 5. Drops (what neighbors actually open)

Drops are **waves when relics/packs become claimable** — not Telegram merch spam.

| Drop type | Who | Why |
|-----------|-----|-----|
| **Wave 0 Settlement** | Waitlist → on-chain allowlist (~100) | First free mint (gas only), no `$NBR` yet |
| Wave 1 Expansion | New neighbors / new houses | Fresh bloodlines; optional restock; `$NBR` gate |
| Public / packs | Broader district | `$NBR` pay or stake-to-mint; fair RNG later |
| Ronte Pack | Pack openers | Fair RNG into rarities; Genesis stays spicy |
| Creator / provenance | Attested earliest source | Creators eat |
| Stake loyalty | Stakers on a house | Skin-in-the-game rewards |

**Wave 0 economy (locked):** ~630 genesis relics across 6 baseline houses; waitlist does **not** have to sell out the caps — unminted supply is reserve for later waves.

Site pack ripper (if shown) = **UI demo** until on-chain open + fair randomness ships.

---

## 6. Neighbor journey

1. **Browse** houses (no wallet required)  
2. **Connect** on Robinhood Chain (testnet while building, mainnet at launch)  
3. **Join Wave 0 waitlist** (sign; capped spots; live progress)  
4. After admin **sync + open mint** → **Claim** relics (allowlisted only)  
5. Hold relics on **cabinet / shelf**  
6. Later: **`$NBR`** → public mint / packs → **stake** → skyline → **DAO**

Connect ≠ mint. Waitlist ≠ automatic claim until allowlist is synced and mint is open.

Connect without a path to relics is a dead end.  
Utility without connect is cosplay.

---

## 7. Tech posture (high level)

- **Chain:** Robinhood Chain — testnet (`46630`) for MVP rails; mainnet (`4663`) for launch
- **Wallet:** wagmi + injected + WalletConnect
- **Waitlist:** Neon Postgres (off-chain signup) → admin `waitlist:sync` → on-chain allowlist
- **Token:** ERC-20 `$NBR` when deployed (`NEXT_PUBLIC_NBR_TOKEN_ADDRESS`) — TBA
- **Relics:** ERC-721 RelicNFT — `houseId`, rarity, inventory reads; **content hash + Ronte evidence** next (metadata / on-chain)
- **Packs:** minter + fair RNG (VRF or commit–reveal) (planned)
- **Admin:** settlement scripts (houses, allowlist, open-mint); later admin UI

No fake APRs. No invented FDV. If a number isn’t real yet, the surface says **TBA**.

---

## 8. Principles

1. **Culture before coin charts**  
2. **Receipts > vibes-only** (hashes, evidence, attestation)  
3. **Utility before supply theater**  
4. **Creators should eat**  
5. **Team boots the district; DAO inherits the keys**  
6. **Not affiliated with Robinhood Markets, Inc.**

---

## 9. Roadmap shape (build order)

| Step | Ship |
|------|------|
| A | Wallet foundation: connect + ETH + `$NBR` slot |
| B | Houses + RelicNFT + cabinet/shelf |
| C | **Wave 0:** waitlist → allowlist sync → free mint |
| D | Content hash + evidence + Ronte attestation on relics |
| E | Wave 1 / new houses + `$NBR`-gated mint |
| F | Real Ronte Packs |
| G | Stake → Skyline |
| H | DAO house keys / governance |

---

## 10. Closing stamp

Neighborhood is not “another memecoin landing page.”

It’s a bet that internet culture can have:

- a **home**
- a **fingerprint**
- a **currency with jobs**
- and a **skyline** that grows when neighbors mean it

**Move in. Don’t forget.**

— Neighborhood · Robinhood Chain · $NBR TBA
