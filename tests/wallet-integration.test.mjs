import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("Rainbow wallet uses a router-level Wagmi provider and a shared header", () => {
  const walletSource = readFileSync(
    new URL("../src/lib/wallet.ts", import.meta.url),
    "utf8",
  );
  const rootSource = readFileSync(
    new URL("../src/routes/__root.tsx", import.meta.url),
    "utf8",
  );
  const routerSource = readFileSync(new URL("../src/router.tsx", import.meta.url), "utf8");
  const headerSource = readFileSync(
    new URL("../src/components/experience.tsx", import.meta.url),
    "utf8",
  );

  assert.match(walletSource, /rainbowWallet/);
  assert.match(walletSource, /chains:\s*\[mainnet, fuse\]/);
  assert.match(routerSource, /Wrap:\s*\(\{ children \}\)\s*=>\s*<WagmiProvider config=\{walletConfig\}>/);
  assert.match(rootSource, /<RainbowKitProvider/);
  assert.match(headerSource, /<ConnectButton\s*\/>/);
  assert.match(headerSource, /useDisconnect/);
  assert.match(headerSource, /account\.isConnected/);
  assert.match(headerSource, /disconnect\.disconnect\(\)/);
  assert.match(headerSource, />\s*\{text\("Disconnect", "Disconnect"\)\s*\}\s*<\/Button>/);
  assert.match(headerSource, /useConnect/);
  assert.match(headerSource, /getWalletErrorMessage/);
  assert.match(headerSource, /Switched to Fuse/);
});
