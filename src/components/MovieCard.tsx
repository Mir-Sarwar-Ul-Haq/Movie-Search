import { useSearchStore } from "../store/searchStore";
import { usePaginatedMovies } from "../hooks/usePaginatedMovies";
import type { Movie } from "../types/movie";

const MovieCard = () => {
  const searchTerm = useSearchStore((state) => state.searchTerm);
  const { 
    data, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage, 
    status, 
    error 
  } = usePaginatedMovies(searchTerm);

  if (status === "pending") {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (status === "error") {
    return <div className="text-center py-10 text-red-500">Error: {error.message}</div>;
  }

  if (!data?.pages || data.pages.length === 0 || data.pages[0].length === 0) {
    return (
      <div className="text-center py-10">
        {searchTerm ? "No movies found. Try another search." : "Search for movies above."}
      </div>
    );
  }

  // Flatten all pages into a single array of movies
  const allMovies = data.pages.flat();

  return (
    <main>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-4">
        {allMovies.map((movie: Movie) => (
          <div key={movie.imdbID} className="bg-white rounded-lg shadow-md p-4">
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
              alt={`${movie.Title} Poster`}
              className="w-full h-84 object-cover rounded-md"
            />
            <p className="text-gray-500 pt-3">{movie.Year}</p>
            <h2 className="text-xl font-bold">{movie.Title}</h2>
            <p className="text-gray-400">{movie.Type}</p>
            <button className="bg-gradient-to-l from-blue-400 to-blue-800 rounded-md text-white px-3 py-1 cursor-pointer w-full mt-2">
              See details
            </button>
          </div>
        ))}
      </div>

      {hasNextPage && (
        <div className="flex justify-center mt-8 mb-8">
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="bg-gradient-to-l from-blue-400 to-blue-800 rounded-md text-white px-6 py-2 cursor-pointer"
          >
            {isFetchingNextPage ? "Loading more..." : "Load More"}
          </button>
        </div>
      )}
    </main>
  );
};

export default MovieCard;
