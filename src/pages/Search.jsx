import React from 'react';
import { Card } from '../components/Card';
import { useFetch } from '../hooks/useFetch';
import { useSearchParams } from 'react-router-dom';


export const Search = ({apiPath}) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get("q");
  const { data: movies } = useFetch(apiPath , queryTerm);
  return (
        <main>
          <section className='py-6'>
            <p className="text-center text-grey-700  dark:text-white text-lg py-5">{movies.length === 0 ? `no result for ${queryTerm}`:`showing result for ${queryTerm}`}</p>
          </section>
          <section className="max-w-7xl mx-auto py-7">
            <div className="flex justify-start other:justify-evenly flex-wrap">
              {movies.map((movie) => (
                <Card key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        </main>
  )
}
