import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { Spinner } from '../components/Spinner';
import { ErrorAlert } from '../components/ErrorAlert';

const OrderDetail = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(error => {
          setError(error);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorAlert message="Failed to load order details." />;

  return (
    <div>
      <Head>
        <title>Order Details</title>
      </Head>
      <h1>Order #{order.id}</h1>
      {/* Order details display */}
    </div>
  );
};

export default OrderDetail;