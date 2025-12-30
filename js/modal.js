const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalOverview = document.getElementById("modalOverview");
const modalRating = document.getElementById("modalRating");

function openMovieModal(movie) {
  modalTitle.textContent = movie.title;
  modalOverview.textContent = movie.overview;
  modalRating.textContent = `⭐ Rating: ${movie.vote_average}`;

  modalImage.src = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "assets/no-image.png";

  const modal = new bootstrap.Modal(
    document.getElementById("movieModal")
  );
  modal.show();
}
