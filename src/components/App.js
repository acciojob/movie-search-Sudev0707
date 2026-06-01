import React, { useState } from "react";
import "./../styles/App.css";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "99eb9fd1";
  const API_URL = "https://www.omdbapi.com/";

  const searchMovies = () => {
    setMovies([]);
    setError("");

    const trimmedSearch = searchTerm.trim();

    if (!trimmedSearch) {
      setError("Invalid movie name. Please try again.");
      return;
    }

    setLoading(true);

    fetch(`${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(trimmedSearch)}`)
      .then(function(response) {
        return response.json();
      })
      .then(function(data) {
        if (data.Response === "True") {
          setMovies(data.Search || []);
          setError("");
        } else {
          setMovies([]);
          setError("Invalid movie name. Please try again.");
        }
        setLoading(false);
      })
      .catch(function(err) {
        console.error("Fetch error:", err);
        setMovies([]);
        setError("Invalid movie name. Please try again.");
        setLoading(false);
      });
  };

  const handleKeyPress = function(e) {
    if (e.key === "Enter") {
      searchMovies();
    }
  };

  return (
    <div className="movie-search-container">
      <h1>Search Movie</h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter movie title..."
          value={searchTerm}
          onChange={function(e) {
            setSearchTerm(e.target.value);
          }}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
        <button onClick={searchMovies} className="search-button">
          Search
        </button>
      </div>

      {loading && <div className="loading">Loading...</div>}

      {error && <div className="error">{error}</div>}

      {!loading && movies.length > 0 && (
        <div className="movies-list">
          {movies.map(function(movie) {
            return (
              <div key={movie.imdbID} className="movie-card">
                {movie.Poster && movie.Poster !== "N/A" ? (
                  <img
                    src={movie.Poster}
                    alt={movie.Title + " poster"}
                    className="movie-poster"
                  />
                ) : (
                  <div className="movie-poster-placeholder">No Poster</div>
                )}
                <div className="movie-info">
                  <h3 className="movie-title">{movie.Title}</h3>
                  <p className="movie-year">Year: {movie.Year}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!loading && !error && searchTerm.trim() !== "" && movies.length === 0 && (
        <div className="no-results">No movies found. Try another title.</div>
      )}
    </div>
  );
};

export default App;