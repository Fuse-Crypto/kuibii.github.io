import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { WagmiProvider } from "wagmi";
import { walletConfig } from "./lib/wallet";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Keep wallet discovery mounted when a route error is retried.
    Wrap: ({ children }) => <WagmiProvider config={walletConfig}>{children}</WagmiProvider>,
  });

  return router;
};
