import React from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import axios from 'axios';
import Head from 'next/head';
import { CRM } from '../../types';

interface ProductDetailPageProps {
  crm: CRM;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ crm }) => {
  return (
    <div>
      <Head>
        <title>{crm.name}</title>
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl">{crm.name}</h1>
      </header>
      <main className="p-4">
        <h2 className="text-xl mb-4">Features</h2>
        <p>{crm.features}</p>
        <h2 className="text-xl mt-4">Pricing</h2>
        <p>{crm.pricing}</p>
        <h2 className="text-xl mt-4">Rating</h2>
        <p>{crm.rating}</p>
      </main>
    </div>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const res = await axios.get('/api/crms');
  const paths = res.data.map((crm: CRM) => ({ params: { id: crm.id.toString() } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const res = await axios.get(`/api/crms/${params?.id}`);
  return {
    props: {
      crm: res.data
    }
  };
};

export default ProductDetailPage;
