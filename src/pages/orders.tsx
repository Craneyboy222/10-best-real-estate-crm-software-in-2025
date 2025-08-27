import React from 'react';
import Head from 'next/head';

const OrdersPage: React.FC = () => {
  return (
    <div>
      <Head>
        <title>Orders</title>
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl">Orders</h1>
      </header>
      <main className="p-4">
        <p>This is where order details will be displayed.</p>
      </main>
    </div>
  );
};

export default OrdersPage;
