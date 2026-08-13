# Neighborhood MVP

**Goal:** one street of the district — connect → (later) limited relic → inventory.  
Everything else is an extension, not a blocker.

---

## Locked rules

1. **Connect ≠ relic.** Wallet only proves you’re a neighbor.
2. **House key ≠ relic.** Key = official house opened by admin/DAO. Relic = NFT the user holds.
3. **Wave 0 (MVP mint):** Neon waitlist (cap 100) → export on-chain allowlist → `open-mint`.  
   Connect ≠ mint. Claim only if allowlisted. **Free (+ gas), no $NBR.**
4. **Wave 1 / public mint & packs:** **with $NBR** (pay or stake-to-mint). Don’t open this in MVP.
5. **Inventory page is required** — users must see their relics.
6. No fake APR / supply on the marketing surface.

---

## Locked economy (genesis)

**Total genesis pool ≈ 630** across 6 baseline houses. Do **not** inflate caps without lore.

| House | supplyCap | maxPerWallet |
|-------|----------:|-------------:|
| nyan | 80 | 1 |
| doge | 80 | 1 |
| chad | 100 | 1 |
| wojak | 100 | 1 |
| pepe | 120 | 1 |
| gm | 150 | 2 |
| **Total** | **630** | |

### Waves

| Wave | Who | Access | Goal |
|------|-----|--------|------|
| **0 Settlement** | Waitlist → allowlist **100** wallets | Free mint while `mintOpen`; expect ~150–220 claims, not full sellout | Early neighbors |
| **After W0** | — | **`mintOpen=false`**. Do **not** pad allowlist just to empty caps | Pause + content |
| **1 Expansion** | New audience + **new houses** (optional small restock of old) | Price / `$NBR` | Fresh drop, keep baseline rare |
| **Public later** | Everyone | `$NBR` / packs | Remainder without raising old caps |

Unminted supply after Wave 0 is **intentional reserve** for later waves — not a defect.

Source of truth for deploy seed: `contracts/houses.seed.json` (keep in sync with `lib/houses.ts`).  
Resync commands for a live contract: [LAUNCH-FLOW.md](./LAUNCH-FLOW.md#resync-genesis-caps-already-deployed-contract), [TESTNET.md](./TESTNET.md), [contracts/README.md](../contracts/README.md).

---

## MVP scope

| In | Out (later) |
|----|-------------|
| Connect + ETH + $NBR TBA slot | Packs / VRF |
| House registry data (seed → then contract) | DAO |
| Relic NFT (simple) | Complex on-chain Ronte |
| Wave 0 allowlist mint | Public $NBR-gated mint |
| `/inventory` | Stake → skyline |
| Admin script settle house | Creator marketplace |

---

## Build sequence

| Step | Deliverable | User feels |
|------|-------------|------------|
| **1** | This doc / rules locked | Clarity |
| **2** | Houses + Relic types + Wave 1 seed | Roster exists |
| **3** | `/inventory` UI (empty + connected) | “My shelf” |
| **4** | Relic NFT contract + address env | Chain ready |
| **5** | Read relics + Wave 0 claim button | First real relic |

---

## Extensibility hooks

- Every relic has `houseId` → later stake pool per house  
- `NEXT_PUBLIC_NBR_TOKEN_ADDRESS` → gate public mint later  
- `NEXT_PUBLIC_RELIC_NFT_ADDRESS` → inventory reads chain  
- House status: `draft → ronte_pending → keyed → mint_open`

---

## Creator / project benefit (MVP-honest)

For Wave 0 curated icons: archival credit + X lore series.  
For live partners later: house + allowlist for their community + optional mint split (TBA %).
