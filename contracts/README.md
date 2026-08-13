# Contracts

See [docs/LAUNCH-FLOW.md](../docs/LAUNCH-FLOW.md) for the full allowlist → mint sequence.

## Quick testnet

```bash
# .env
# DEPLOYER_PRIVATE_KEY=0x...
# ALLOWLIST_ADDRESSES=0xYourWallet,...
# NEXT_PUBLIC_CHAIN_ENV=testnet

pnpm contracts:compile
pnpm contracts:deploy:testnet   # mint CLOSED by default
# …post houses / add allowlist…
pnpm contracts:open-mint          # unlock Claim
```

For instant mint testing only:

```bash
MINT_OPEN_ON_DEPLOY=true pnpm contracts:deploy:testnet
```

## Genesis caps (≈630)

Seed: [`houses.seed.json`](./houses.seed.json). Locked numbers in [docs/MVP.md](../docs/MVP.md).

New deploys pick up the seed automatically. To resync an **already-deployed** RelicNFT:

```bash
pnpm contracts:upsert-house -- --id=nyan --cap=80 --max=1
pnpm contracts:upsert-house -- --id=doge --cap=80 --max=1
pnpm contracts:upsert-house -- --id=chad --cap=100 --max=1
pnpm contracts:upsert-house -- --id=wojak --cap=100 --max=1
pnpm contracts:upsert-house -- --id=pepe --cap=120 --max=1
pnpm contracts:upsert-house -- --id=gm --cap=150 --max=2
```
