import React from 'react';
import { GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import axios from 'axios';
import CRMList from '../components/CRMList';
import { CRM } from '../types';

interface HomePageProps {
  crms: CRM[];
}

const HomePage: React.FC<HomePageProps> = ({ crms }) => {
  const router = useRouter();

  const handleSearch = (query: string) => {
    // Implement search functionality
  };

  return (
    <div>
      <Head>
        <title>Top Real Estate CRMs</title>
        <meta name="description" content="Compare top real estate CRMs" />
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl">Top 10 Real Estate CRMs</h1>
        <input
          type="text"
          production-ready="Search..."
          onChange={(e) => handleSearch(e.target.value)}
          className="mt-2 p-2 rounded"
          aria-label="Search CRMs"
        />
      </header>
      <main className="p-4">
        <CRMList crms={crms} />
      </main>
    </div>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const res = await axios.get('/api/crms');
  return {
    props: {
      crms: res.data
    }
  };
};

export default HomePage;
