import { useState, useEffect } from "react";

import "./index.css";

function App() {


  const API_KEY = "e27904c5ed8fcbf3be3f16857abcf7ca";

  const [movie, setMovie] = useState("");

  const [movies, setMovies] = useState([]);
const [darkMode, setDarkMode] = useState(false);
const [loading, setLoading] = useState(false);
const [favorites, setFavorites] = useState(

JSON.parse(localStorage.getItem("favorites")) || []

);
  async function getTrendingMovies() {

  setLoading(true);

  try{

    const url =
      `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`;

    const response = await fetch(url);

    const data = await response.json();

    setMovies(data.results || []);

  }

  catch(error){

    console.log(error);

  }

  finally{

    setLoading(false);

  }

}

  // Run once when page loads

  useEffect(() => {

    getTrendingMovies();

  }, []);

  // Search movies

  async function searchMovie() {

  if (movie.trim() === "") return;

  setLoading(true);

  try {

    const url =
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${movie}`;

    const response = await fetch(url);

    const data = await response.json();

    setMovies(data.results || []);

  }

  catch(error){

    console.log(error);

  }

  finally{

    setLoading(false);

  }

}
function addFavorite(movie){

const exists = favorites.find(

item => item.id === movie.id

);

if(exists){

return;

}

setFavorites([

...favorites,

movie

]);

}
useEffect(()=>{

localStorage.setItem(

"favorites",

JSON.stringify(favorites)

);

},[favorites]);
  return (

    <div className={`container ${darkMode ? "dark" : ""}`}>

      <h1>🎬 Movie Explorer</h1>

      <h3>🔥 Trending movies + Search any movie</h3>
<button
className="theme-btn"
onClick={() => setDarkMode(!darkMode)}
>

{darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}

</button>
      <div className="search-box">

        <input

          type="text"

          placeholder="Search movies..."

          value={movie}

          onChange={(e) => setMovie(e.target.value)}

          onKeyDown={(e) => {

            if (e.key === "Enter") {

              searchMovie();

            }

          }}

        />

        <button onClick={searchMovie}>

          Search

        </button>

      </div>

      <h2>Popular Right Now</h2>
<h3>

❤️ Favorites: {favorites.length}

</h3>
{loading && (

<h2>

⏳ Loading movies...

</h2>

)}
<div className="stats">

❤️ Favorites: {favorites.length}

</div>
      <div className="movie-grid">

        {movies.map((item) => (

          <div key={item.id} className="movie-card">

            <img

              src={

                item.poster_path

                  ? `https://image.tmdb.org/t/p/w500${item.poster_path}`

                  : "https://via.placeholder.com/500x750?text=No+Image"

              }

              alt={item.title}

            />

            <h3>{item.title}</h3>

            <p>⭐ {item.vote_average}</p>

            <p>📅 {item.release_date}</p>

            <p className="overview">

              {item.overview || "No description available"}

            </p>
<button

className="fav-btn"

onClick={() => addFavorite(item)}

>

❤️ Save

</button>
          </div>

        ))}

      </div>

    </div>

  );

}

export default App;