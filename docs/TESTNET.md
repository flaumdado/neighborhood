# MVP testnet checklist

See also [MVP.md](./MVP.md) and [contracts/README.md](../contracts/README.md).

## You do once

1. Create a throwaway MetaMask account for deploy (or use a test one).
2. `.env`:
   - `NEXT_PUBLIC_CHAIN_ENV=testnet`
   - `DEPLOYER_PRIVATE_KEY=0x...`
   - `ALLOWLIST_ADDRESSES=0xYourMainTestWallet` (if different from deployer)
3. Faucet ETH: https://faucet.testnet.chain.robinhood.com
4. `pnpm contracts:compile && pnpm contracts:deploy:testnet`
5. Restart `pnpm dev`
6. MetaMask network Chain ID **46630**
7. `/inventory` → Claim → relic on shelf

## Already deployed? Resync genesis caps (≈630)

If this testnet RelicNFT was deployed with older caps, update on-chain (mint stays closed without `--open`):

```bash
pnpm contracts:upsert-house -- --id=nyan --cap=80 --max=1
pnpm contracts:upsert-house -- --id=doge --cap=80 --max=1
pnpm contracts:upsert-house -- --id=chad --cap=100 --max=1
pnpm contracts:upsert-house -- --id=wojak --cap=100 --max=1
pnpm contracts:upsert-house -- --id=pepe --cap=120 --max=1
pnpm contracts:upsert-house -- --id=gm --cap=150 --max=2
```

Same block lives in [LAUNCH-FLOW.md](./LAUNCH-FLOW.md) and [contracts/README.md](../contracts/README.md).

## What “deploy RelicNFT” means

Not a meme — the **NFT factory contract** on testnet. Houses (NYAN/DOGE/…) are seeded in the same script.
