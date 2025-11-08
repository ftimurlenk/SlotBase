# SlotBase — Vite + React + Tailwind + Farcaster (optional) + Onchain MVP

- Daily **check-in** (5 spins/day, midnight reset via `tzOffset`)
- Win = 3 aynı sembol → **RewardVault** üzerinden ERC20 (ör. $MOCHI) dağıtımı
- UI’da emojiler yerine **Base meme token** simgeleri (MOCHI / BRETT / TOSHI / DEGEN)

## Geliştirme
```bash
npm i
npm run dev
```
Farcaster Mini App:
```bash
npm i @farcaster/miniapp-sdk
```

## Çevre değişkeni
`.env` içine:
```
VITE_SLOTBASE_ADDRESS=0xYourDeployedContract
```

## Kontratlar
- `onchain/RewardVault.sol` — winId→token ve winId→amount yönetir; sadece SlotBase çağırabilir.
- `onchain/SlotBase.sol` — check-in, spin, reset; kazanınca RewardVault.distribute().

> RNG MVP içindir (prevrandao). Prod için Chainlink VRF'e geçin.
