import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AppProps } from "next/app";
import Head from "next/head";
import React from "react";
import "@/styles/globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import CelestialSunPass from "@/components/CelestialSunPass";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const siteUrl = "https://kielbyrne.com";
const title =
  "Kiel H. Byrne | Frontend Developer • Systems & Creative Problem Solver";
const description =
  "Frontend Software Developer, systems consultant at TenK Solutions, and creative problem solver.";
const image = `${siteUrl}/img/og-card.png`;

const App = ({ Component, pageProps, router }: AppProps) => {
  const url = `${siteUrl}${router.asPath.split(/[?#]/)[0]}`;
  const [queryClient] = React.useState(() => new QueryClient());
  return (
    <ThemeProvider>
      <ChakraProvider value={defaultSystem}>
        <QueryClientProvider client={queryClient}>
          <ReactQueryDevtools />
          <GoogleAnalytics />
          <Head>
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1"
            />
            <meta name="description" content={description} />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={url} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
          </Head>
          <CelestialSunPass />
          <Component {...pageProps} />
        </QueryClientProvider>
      </ChakraProvider>
    </ThemeProvider>
  );
};

export default App;
