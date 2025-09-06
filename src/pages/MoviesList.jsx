import React from 'react';
import { Card } from '../components/Card';
import { useFetch } from '../hooks/useFetch';

export const MoviesList = ({apiPath}) => {
  const { data: movies, loading, error } = useFetch(apiPath
  );

  if (loading) return <p className="text-center text-lg">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <main>
      <section className="max-w-7xl mx-auto py-7">
        <div className="flex justify-start other:justify-evenly flex-wrap">
          {movies.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  );
};
