# Launch flow (provenance → waitlist → mint)

## Product sequence

1. **Compile + deploy** RelicNFT (testnet first; mint closed)
2. **Settle houses** one by one (art → hash → dossier evidence → upsert → attest)
3. **Neon DB** (`DATABASE_URL`) + `pnpm db:push` — Wave 0 waitlist table
4. **Open waitlist UI** with `NEXT_PUBLIC_WAITLIST_OPEN=true`
5. **Sync waitlist on-chain** (`pnpm waitlist:sync`)
6. **Open mint** (`pnpm contracts:open-mint`) — only allowlisted wallets can claim from attested houses
7. Later: `$NBR` + Wave 1/public flow

## Commands

```bash
# 1) compile
pnpm contracts:compile

# 2) deploy testnet (mint CLOSED)
#    .env: DEPLOYER_PRIVATE_KEY, ALLOWLIST_ADDRESSES
pnpm contracts:deploy:testnet

# quick test that skips the wait (optional):
# MINT_OPEN_ON_DEPLOY=true pnpm contracts:deploy:testnet

# 3) settle each house before any waitlist launch
#    (you can run these house-by-house as relics are finalized)
pnpm provenance:hash -- --house=nyan
pnpm contracts:upsert-house -- --id=nyan --cap=80 --max=1
pnpm contracts:attest-house -- --house=nyan

# 4) Neon waitlist (once):
#    DATABASE_URL=postgresql://...  in .env
pnpm db:push
# set NEXT_PUBLIC_WAITLIST_OPEN=true in deploy env
# neighbors Join on /#wave0 (Neon). Then push ALL waitlisted wallets on-chain:
pnpm waitlist:sync

# 5) open Wave 0 mint (all houses) or one
pnpm contracts:open-mint
pnpm contracts:open-mint -- --house=nyan

# 6) add a new house later (mint closed unless --open)
# + art/name in lib/houses.ts + row in contracts/houses.seed.json
pnpm provenance:hash -- --house=newhouse
pnpm contracts:upsert-house -- --id=newhouse --cap=80 --max=1 --attest

# 7) mainnet when testnet is good
#    NEXT_PUBLIC_CHAIN_ENV=mainnet  (separate waitlist rows in Neon)
#    set DATABASE_URL on Vercel
pnpm contracts:deploy:mainnet
```

## Wave 0 access rules

| Step | Who can | Who cannot |
|------|---------|------------|
| Connect wallet | Anyone | — |
| Join waitlist | Wallet on Robinhood chain (when `NEXT_PUBLIC_WAITLIST_OPEN=true`) | Waitlist closed / wrong chain / list full |
| Claim after `open-mint` | On-chain allowlist **and** attested house | Not synced / house not attested |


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
