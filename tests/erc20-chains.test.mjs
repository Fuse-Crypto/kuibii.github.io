import test from 'node:test';
import assert from 'node:assert/strict';

const { ERC20_CHAINS, ERC20_FACTORY_ADDRESS, isErc20Deployed } = await import('../src/lib/erc20-chains.ts');

test('factory address is the published CREATE2 address', () => {
  assert.equal(ERC20_FACTORY_ADDRESS, '0x9464351cAC0880D8D4aeb4F26A29DD6860b93E39');
});

test('Fuse mainnet is deployed; Fuse testnet is not listed', () => {
  assert.equal(isErc20Deployed(122), true);
  assert.equal(ERC20_CHAINS.some((e) => e.chain.id === 123), false);
});

test('Berachain mainnet and testnet are listed but not yet deployed', () => {
  assert.deepEqual(
    ERC20_CHAINS.filter((e) => e.chain.name.startsWith('Berachain')).map((e) => [e.chain.id, e.testnet, e.deployed]),
    [[80094, false, false], [80069, true, false]],
  );
});
