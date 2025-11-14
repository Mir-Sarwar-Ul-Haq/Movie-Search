// src/hooks/usePaginatedMovies.ts
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchMoviesPaginated } from "../api/fetchMoviesPaginated";
import type { Movie } from "../types/movie";

export const usePaginatedMovies = (searchTerm: string) => {
  return useInfiniteQuery<
    Movie[],                  // TQueryFnData (return type of fetch function)
    Error,                    // TError
    Movie[],                  // TData (processed data, same here)
    [string, string],         // TQueryKey
    number                    // TPageParam (type of page parameter)
  >({
    queryKey: ["movies", searchTerm],
    initialPageParam: 1,      // Set initial page parameter to 1
    queryFn: ({ pageParam }) => {
      // Ensure pageParam is a number
      const page = typeof pageParam === 'number' ? pageParam : 1;
      return fetchMoviesPaginated({ query: searchTerm, pageParam: page });
    },
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 10 ? allPages.length + 1 : undefined;
    },
    enabled: !!searchTerm,
    staleTime: 1000 * 60 * 5,
  });
};
