import '@/styles/globals.css';
import { siweClient } from '@/utils/siweClient';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConnectKitProvider, getDefaultConfig } from 'connectkit';
import type { AppProps } from 'next/app';
import { WagmiProvider, createConfig, http } from 'wagmi';
import { mainnet, sepolia as sepoliaBase } from 'wagmi/chains';

const alchemyId = process.env.NEXT_PUBLIC_ALCHEMY_ID;

// Show the native currency as "SepoliaETH" everywhere (connectkit modal, page).
const sepolia = {
  ...sepoliaBase,
  nativeCurrency: { ...sepoliaBase.nativeCurrency, symbol: 'SepoliaETH' },
};

const config = createConfig(
  getDefaultConfig({
    walletConnectProjectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,
    appName: 'My ConnectKit App',
    // Sepolia first = default network.
    chains: [sepolia, mainnet],
    // Explicit transports so balances resolve reliably. Uses Alchemy when
    // NEXT_PUBLIC_ALCHEMY_ID is set, otherwise falls back to the chain's
    // default public RPC (http() with no url).
    transports: {
      [mainnet.id]: http(
        alchemyId
          ? `https://eth-mainnet.g.alchemy.com/v2/${alchemyId}`
          : undefined
      ),
      [sepolia.id]: http(
        alchemyId
          ? `https://eth-sepolia.g.alchemy.com/v2/${alchemyId}`
          : undefined
      ),
    },
    // connectkit 1.9 enables the Aave Account connector by default, but it
    // throws "Aave Account is not connected" unless AaveAccountSdk.connect()
    // is called. We don't use it, so turn it off.
    enableAaveAccount: false,
  })
);

const queryClient = new QueryClient();

export default function App({ Component, pageProps }: AppProps) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <siweClient.Provider>
          <ConnectKitProvider options={{ initialChainId: sepolia.id }}>
            <Component {...pageProps} />
          </ConnectKitProvider>
        </siweClient.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
