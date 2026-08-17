# Provenance and Ronte (Wave 0)

Neighborhood uses a hybrid provenance model: dossier evidence off-chain + attestation on-chain.

## What is proven

We do not claim "this is the first file on the internet".
We prove a transparent chain:

1. Canonical media file fixed by Neighborhood (`contentHash` from `/public/memes/...`)
2. Public evidence links (`evidence[]`) describing lineage / earliest-known context
3. Owner attestation on-chain (`attestHouse`) that marks house as Ronte-attested

A relic is a mint from an attested house, not a user-uploaded file.

## Dossier format

Each house has `data/houses/<id>.json`:

- `mediaPath`: canonical file location
- `contentHash`: keccak256 of file bytes
- `ronteStatus`: `draft | pending | attested`
- `attestedAt`: ISO timestamp after attestation
- `evidence[]`: `{ url, note, date, kind }`
- `disclaimer`: legal/editorial scope

## On-chain requirements

`RelicNFT` house state includes:

- `contentHash` (`bytes32`)
- `ronteStatus` (`0 none, 1 pending, 2 attested`)

`mintWave0` requires:

- allowlisted wallet
- house keyed + mintOpen
- `ronteStatus == 2`
- `contentHash != 0x0`

## Operator commands

```bash
# 1) Compute content hash from media bytes
pnpm provenance:hash -- --house=nyan

# 2) Upsert cap / limits
pnpm contracts:upsert-house -- --id=nyan --cap=80 --max=1

# 3) Attest house on-chain from dossier hash
pnpm contracts:attest-house -- --house=nyan
```

Tip: `pnpm contracts:upsert-house -- --id=nyan --cap=80 --max=1 --attest`
performs upsert + attestation in one command.

## Mainnet launch order

1. Deploy new `RelicNFT` (mint closed)
2. Settle and attest all intended Wave 0 houses
3. Set `NEXT_PUBLIC_WAITLIST_OPEN=true`
4. Collect waitlist entries and run `pnpm waitlist:sync`
5. Open mint (`pnpm contracts:open-mint`)

This keeps provenance commitments ahead of distribution.
