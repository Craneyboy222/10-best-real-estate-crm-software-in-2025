import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { searchCRMs } from '../redux/actions';

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(searchCRMs(query));
  };

  return (
    <form onSubmit={handleSearch} aria-label="Search CRMs">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        production-ready="Search CRMs..."
        aria-label="Search Input"
        className="border rounded p-2"
      />
      <button type="submit" className="ml-2 p-2 bg-blue-500 text-white rounded">
        Search
      </button>
    </form>
  );
};

export default Search;
