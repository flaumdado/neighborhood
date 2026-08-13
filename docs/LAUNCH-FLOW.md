# Launch flow (allowlist → houses → mint → token)

## Product sequence

1. **Deploy** RelicNFT (testnet first)
2. **Neon DB** (`DATABASE_URL`) + `pnpm db:push` — Wave 0 waitlist table
3. **Waitlist on `/inventory`** (cap 100, Robinhood chain + sign) — mint still closed
4. **Export → on-chain allowlist** (`pnpm waitlist:export -- --add-cmd`)
5. **Baseline houses** keyed, `mintOpen=false`
6. Post / add houses over time
7. **`contracts:open-mint`** — only on-chain allowlisted (from waitlist) can Claim
8. Later: `$NBR` + public gated mint
9. Keep adding houses with `contracts:upsert-house`

## Commands

```bash
# 1) compile
pnpm contracts:compile

# 2) deploy testnet (houses KEYED, mint CLOSED)
#    .env: DEPLOYER_PRIVATE_KEY, ALLOWLIST_ADDRESSES
pnpm contracts:deploy:testnet

# quick test that skips the wait (optional):
# MINT_OPEN_ON_DEPLOY=true pnpm contracts:deploy:testnet

# 3) Neon waitlist (once):
#    DATABASE_URL=postgresql://...  in .env
pnpm db:push
# neighbors Join on /#wave0 (Neon). Then push ALL waitlisted wallets on-chain:
pnpm waitlist:sync
# (preferred — one command. Old way: waitlist:export -- --add-cmd then allowlist)

# 4) open Wave 0 mint (all houses) or one
pnpm contracts:open-mint
pnpm contracts:open-mint -- --house=nyan

# 5) add a new house later (mint closed unless --open)
# + art/name in lib/houses.ts + row in contracts/houses.seed.json
pnpm contracts:upsert-house -- --id=newhouse --cap=80 --max=1

# 6) mainnet when testnet is good
#    NEXT_PUBLIC_CHAIN_ENV=mainnet  (separate waitlist rows in Neon)
#    set DATABASE_URL on Vercel
pnpm contracts:deploy:mainnet
```

## Wave 0 access rules

| Step | Who can | Who cannot |
|------|---------|------------|
| Connect wallet | Anyone | — |
| Join waitlist | Wallet on Robinhood chain (testnet/mainnet matching site) | Wrong chain / list full |
| Claim after `open-mint` | On-chain allowlist (exported from waitlist) | Not waitlisted / not synced |


## NFT image in MetaMask / wallets

Contract `tokenURI` = `{baseURI}{tokenId}` (default `https://www.neighborhood.cards/api/relic/1`).  
Site route `app/api/relic/[tokenId]` returns ERC-721 JSON + house image from `/memes/…`.

1. Deploy the site (API must be publicly reachable — MetaMask cannot load `localhost`).
2. Ensure prod env has `NEXT_PUBLIC_RELIC_NFT_ADDRESS` + `NEXT_PUBLIC_CHAIN_ENV` matching the contract.
3. If baseURI is wrong:
   ```bash
   pnpm contracts:set-base-uri
   # or: pnpm contracts:set-base-uri -- --uri=https://www.neighborhood.cards/api/relic/
   ```
4. On `/inventory` images already work from local house art even before metadata is live.

## Resync genesis caps (already-deployed contract)

Fresh `deploy` reads `contracts/houses.seed.json` (total **630**).  
If the live contract still has older caps, push the locked economy (see [MVP.md](./MVP.md)):

```bash
pnpm contracts:upsert-house -- --id=nyan --cap=80 --max=1
pnpm contracts:upsert-house -- --id=doge --cap=80 --max=1
pnpm contracts:upsert-house -- --id=chad --cap=100 --max=1
pnpm contracts:upsert-house -- --id=wojak --cap=100 --max=1
pnpm contracts:upsert-house -- --id=pepe --cap=120 --max=1
pnpm contracts:upsert-house -- --id=gm --cap=150 --max=2
```

Omit `--open` so mint stays closed unless you intentionally reopen.

## Switch site network

```bash
NEXT_PUBLIC_CHAIN_ENV=testnet   # default for MVP
NEXT_PUBLIC_CHAIN_ENV=mainnet   # after mainnet deploy + new RELIC address
```

MetaMask:
- Testnet chain id **46630**
- Mainnet chain id **4663**

Faucet (testnet): https://faucet.testnet.chain.robinhood.com
