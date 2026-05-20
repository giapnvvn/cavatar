import { AppProps } from 'next/app';
import Head from 'next/head';
import { ColorScheme, ColorSchemeProvider, MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import "../styles/globals.css";
import AnalyticsComponent from '../components/Analytics'
import { TrackClick, ConversionSale } from '../components/TrackDeskScripts';

import {
  EthereumClient,
  w3mConnectors,
  w3mProvider,
} from "@web3modal/ethereum";
import { Web3Modal } from "@web3modal/react";
import { useEffect, useState } from "react";
import { WagmiConfig, createConfig, configureChains } from "wagmi";
import {
  arbitrum,
  avalanche,
  bscTestnet,
  bsc,
  fantom,
  gnosis,
  mainnet,
  optimism,
  polygon,
} from "wagmi/chains";
import HeadMeta from '@/components/HeadMeta';

// 1. Get projectID at https://cloud.walletconnect.com
if (!process.env.NEXT_PUBLIC_PROJECT_ID) {
  throw new Error("You need to provide NEXT_PUBLIC_PROJECT_ID env variable");
}
const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;

// 2. Configure wagmi client

const chains = [
  //bscTestnet,
  bsc,
];

const { publicClient } = configureChains(chains, [w3mProvider({ projectId })])

const wagmiConfig = createConfig({
  autoConnect: true,
  connectors: w3mConnectors({ projectId, chains }),
  publicClient
})


// 3. Configure modal ethereum client
const ethereumClient = new EthereumClient(wagmiConfig, chains);

// 4. Wrap your app with WagmiProvider and add <Web3Modal /> compoennt
export default function App({ Component, pageProps } : AppProps) {
  const [ready, setReady] = useState(false);

  const [colorScheme, setColorScheme] = useState<ColorScheme>('light');
  const toggleColorScheme = (value?: ColorScheme) =>
  setColorScheme(value || (colorScheme === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <>
      <AnalyticsComponent/>
      <TrackClick/>
      <HeadMeta/>
      {ready ? (
        <WagmiConfig config={wagmiConfig}>
          <ColorSchemeProvider colorScheme={colorScheme} toggleColorScheme={toggleColorScheme}>
            <MantineProvider
              theme={{
                colorScheme,
                colors : {
                  'bright-pink': ['#F0BBDD', '#ED9BCF', '#EC7CC3', '#ED5DB8', '#F13EAF', '#F71FA7', '#FF00A1', '#E00890', '#C50E82', '#AD1374'],
                }
              }}
              withGlobalStyles
              withNormalizeCSS
              // theme={{
              //   /** Put your mantine theme override here */
              //   colorScheme: {colorScheme},
              //   components: {
              //     InputWrapper: {
              //       styles: (theme) => ({
              //         label: {
              //           backgroundColor:
              //             theme.colorScheme === 'dark' ? 'rgba(255, 255, 255, 1)' : 'rgba(0, 0, 0, 1)',
              //         },
              //       }),
              //     },

              //     Input: {
              //       styles: (theme) => ({
              //         input: { borderWidth: 0,backgroundColor: theme.colors.gray[0] },
              //       }),
              //     },
              //   },
              // }}
              >
              <Notifications />
              <Component {...pageProps} />
            </MantineProvider>
          </ColorSchemeProvider>
        </WagmiConfig>
      ) : null}

      <Web3Modal
        projectId={projectId}
        ethereumClient={ethereumClient}
        themeVariables = {{
          '--w3m-background-color' : '#000',
          '--w3m-logo-image-url' : '/cavatar_256_256.png',
          '--w3m-text-medium-regular-size':'1.1rem',
          '--w3m-text-medium-regular-line-height':'50px',
        }}
      />
    </>
  );
}
