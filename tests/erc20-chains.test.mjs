import test from 'node:test';
import assert from 'node:assert/strict';

const { ERC20_CHAINS, ERC20_FACTORY_ADDRESS, isErc20Deployed } = await import('../src/lib/erc20-chains.ts');

test('factory address is the CREATE2 address of contracts/src/ERC20Factory.sol', () => {
  assert.equal(ERC20_FACTORY_ADDRESS, '0xF87A3734B1FAFc0cC2B648C7B6cF8a9A56158fBa');
});

test('Fuse mainnet is listed but not yet deployed; Fuse testnet is not listed', () => {
  assert.equal(ERC20_CHAINS.some((e) => e.chain.id === 122), true);
  assert.equal(isErc20Deployed(122), false);
  assert.equal(ERC20_CHAINS.some((e) => e.chain.id === 123), false);
});

test('Berachain mainnet and testnet are listed but not yet deployed', () => {
  assert.deepEqual(
    ERC20_CHAINS.filter((e) => e.chain.name.startsWith('Berachain')).map((e) => [e.chain.id, e.testnet, e.deployed]),
    [[80094, false, false], [80069, true, false]],
  );
});
