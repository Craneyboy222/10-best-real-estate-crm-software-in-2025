import { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Real Estate CRM Comparison</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Compare top real estate CRMs with features, pricing, and reviews." />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;