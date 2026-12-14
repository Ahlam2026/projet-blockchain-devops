# Projet Blockchain DevOps : smart contract sur Sepolia

Projet du Master IA et Économie numérique : un smart contract Solidity testé automatiquement et déployé sur le réseau de test Sepolia avec GitHub Actions.

## Contenu
- `contracts/SimpleStorage.sol` : contrat qui stocke un entier (`set`, `get`, événement `ValueChanged`)
- `test/SimpleStorage.test.js` : test Hardhat (Mocha et Chai)
- `scripts/deploy.js` : déploiement du contrat
- `scripts/interact.js` : appel de `set(42)` sur le contrat déployé
- `.github/workflows/deploy.yml` : pipeline CI/CD (jobs `test` puis `deploy`)

## Lancer en local
```bash
npm ci
npx hardhat compile
npx hardhat test
```

## Déploiement automatique
À chaque `push` sur `main` (ou manuellement), GitHub Actions exécute les tests, puis déploie le contrat sur Sepolia si les tests réussissent.

Secrets GitHub requis : `SEPOLIA_RPC_URL` et `PRIVATE_KEY` (portefeuille de test uniquement).

## Preuve de déploiement
- Adresse du contrat : `0xFa936E8335Da5b7CcDE2815065d89D679CeD2bDC`
- Etherscan : https://sepolia.etherscan.io/address/0xFa936E8335Da5b7CcDE2815065d89D679CeD2bDC