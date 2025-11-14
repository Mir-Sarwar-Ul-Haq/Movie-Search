// src/api/fetchMoviesPaginated.ts
import { api } from "./axios";
import type { MovieSearchResponse, Movie } from "../types/movie";

export const fetchMoviesPaginated = async ({
  query,
  pageParam,
}: {
  query: string;
  pageParam: number;
}): Promise<Movie[]> => {
  if (!query) return [];
  
  const res = await api.get<MovieSearchResponse>("", {
    params: {
      s: query,
      page: pageParam,
    },
  });

  if (res.data.Response === "False") {
    throw new Error(res.data.Error || "No results");
  }

  return res.data.Search || [];
};
