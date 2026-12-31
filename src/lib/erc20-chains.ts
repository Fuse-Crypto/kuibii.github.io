import { berachain, berachainBepolia, fuse } from "viem/chains";

// Same address on every chain: contracts/src/ERC20Factory.sol is deployed with CREATE2.
export const ERC20_FACTORY_ADDRESS = "0xF87A3734B1FAFc0cC2B648C7B6cF8a9A56158fBa" as const;

export type Erc20Chain = {
  chain: typeof fuse | typeof berachain | typeof berachainBepolia;
  testnet: boolean;
  // true only once the factory is confirmed on-chain at ERC20_FACTORY_ADDRESS.
  deployed: boolean;
};

export const ERC20_CHAINS: readonly Erc20Chain[] = [
  { chain: fuse, testnet: false, deployed: false },
  { chain: berachain, testnet: false, deployed: false },
  { chain: berachainBepolia, testnet: true, deployed: false },
];

export function getErc20Chain(chainId: number | undefined) {
  return ERC20_CHAINS.find((entry) => entry.chain.id === chainId);
}

export function isErc20Deployed(chainId: number | undefined) {
  return getErc20Chain(chainId)?.deployed === true;
}
