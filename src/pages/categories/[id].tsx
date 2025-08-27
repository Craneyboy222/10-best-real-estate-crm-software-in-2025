import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { Spinner } from '../components/Spinner';
import { ErrorAlert } from '../components/ErrorAlert';

const CategoryDetail = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(error => {
          setError(error);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorAlert message="Failed to load category details." />;

  return (
    <div>
      <Head>
        <title>Category Details</title>
      </Head>
      <h1>{category.name}</h1>
      {/* Category details display */}
    </div>
  );
};

export default CategoryDetail;