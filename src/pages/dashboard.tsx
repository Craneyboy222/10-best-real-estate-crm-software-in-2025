import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';
import CRMList from '../components/CRMList';
import { CRM } from '../types';

interface DashboardPageProps {
  crms: CRM[];
}

const DashboardPage: React.FC<DashboardPageProps> = ({ crms }) => {
  const router = useRouter();

  const handleRemoveFavorite = async (crmId: number) => {
    try {
      await axios.delete(`/api/favorites/${crmId}`);
      router.reload();
    } catch (error) {
      console.error('Failed to remove favorite', error);
    }
  };

  return (
    <div>
      <Head>
        <title>User Dashboard</title>
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl">Dashboard</h1>
      </header>
      <main className="p-4">
        <h2 className="text-xl mb-4">Your Favorite CRMs</h2>
        <CRMList crms={crms} onRemoveFavorite={handleRemoveFavorite} />
      </main>
    </div>
  );
};

export const getServerSideProps = async () => {
  const res = await axios.get('/api/favorites');
  return {
    props: {
      crms: res.data
    }
  };
};

export default DashboardPage;
