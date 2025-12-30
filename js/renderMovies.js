const moviesContainer = document.getElementById("movies");

async function renderMovies() {
  moviesContainer.innerHTML = "";

  const movies = await getMovies();

  if (!movies) {
    moviesContainer.innerHTML = "<p>Error al cargar películas</p>";
    return;
  }

  movies.forEach(movie => {
    const movieCard = document.createElement("div");
    movieCard.className = "col-sm-6 col-md-4 col-lg-3";

    movieCard.innerHTML = `
      <div class="card h-100 movie-card">
        <img 
          src="https://image.tmdb.org/t/p/w500${movie.poster_path}" 
          class="card-img-top"
          alt="${movie.title}"
        >
        <div class="card-body">
          <h6>${movie.title}</h6>
          <p class="text-warning">⭐ ${movie.vote_average}</p>
        </div>
      </div>
    `;

    movieCard.addEventListener("click", () => {
      openMovieModal(movie);
    });

    moviesContainer.appendChild(movieCard);
  });
}

renderMovies();
