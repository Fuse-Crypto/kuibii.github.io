# ERC20 factory

`createToken(name, symbol)` creates an ERC20 token with 18 decimals and a fixed supply of 1,000,000.
The caller receives the full supply. Neither the factory nor the tokens have an owner.

## Test

Requires [Foundry](https://getfoundry.sh).

```sh
npm ci
forge test
```

## Deploy

The factory is deployed through the standard CREATE2 deployer (`0x4e59b44847b379578588920cA78FbF26c0B4956C`),
so it has the same address on every chain: `0xF87A3734B1FAFc0cC2B648C7B6cF8a9A56158fBa`.
Changing the contract or the compiler settings changes this address.

```sh
SALT=0x0000000000000000000000000000000000000000000000000000000000000000
INIT_CODE=$(forge inspect ERC20Factory bytecode)
cast send 0x4e59b44847b379578588920cA78FbF26c0B4956C "$SALT${INIT_CODE#0x}" \
  --rpc-url https://rpc.fuse.io --interactive
```

After deploying, set `deployed: true` for that chain in `src/lib/erc20-chains.ts`.
