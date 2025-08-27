import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { Spinner } from '../components/Spinner';
import { ErrorAlert } from '../components/ErrorAlert';
import { Chart } from '../components/Chart';

const AdminAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/analytics')
      .then(response => {
        setAnalyticsData(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorAlert message="Failed to load analytics." />;

  return (
    <div>
      <Head>
        <title>Analytics</title>
      </Head>
      <h1>Analytics</h1>
      {analyticsData && <Chart data={analyticsData} />}
    </div>
  );
};

export default AdminAnalytics;