import { berachain, berachainBepolia, fuse } from "viem/chains";

// Same address on every chain: the contract is deployed with CREATE2.
export const ERC20_FACTORY_ADDRESS = "0x9464351cAC0880D8D4aeb4F26A29DD6860b93E39" as const;

export const ERC20_FACTORY_SOURCE_URL = `https://repo.sourcify.dev/122/${ERC20_FACTORY_ADDRESS}`;

export type Erc20Chain = {
  chain: typeof fuse | typeof berachain | typeof berachainBepolia;
  testnet: boolean;
  // true only once the factory is confirmed on-chain at ERC20_FACTORY_ADDRESS.
  deployed: boolean;
};

export const ERC20_CHAINS: readonly Erc20Chain[] = [
  { chain: fuse, testnet: false, deployed: true },
  { chain: berachain, testnet: false, deployed: false },
  { chain: berachainBepolia, testnet: true, deployed: false },
];

export function getErc20Chain(chainId: number | undefined) {
  return ERC20_CHAINS.find((entry) => entry.chain.id === chainId);
}

export function isErc20Deployed(chainId: number | undefined) {
  return getErc20Chain(chainId)?.deployed === true;
}
