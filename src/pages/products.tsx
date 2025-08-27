import React from 'react';
import Head from 'next/head';
import axios from 'axios';
import CRMList from '../components/CRMList';
import { CRM } from '../types';

interface ProductsPageProps {
  crms: CRM[];
}

const ProductsPage: React.FC<ProductsPageProps> = ({ crms }) => {
  return (
    <div>
      <Head>
        <title>All CRMs</title>
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl">All CRMs</h1>
      </header>
      <main className="p-4">
        <CRMList crms={crms} />
      </main>
    </div>
  );
};

export const getStaticProps = async () => {
  const res = await axios.get('/api/crms');
  return {
    props: {
      crms: res.data
    }
  };
};

export default ProductsPage;
