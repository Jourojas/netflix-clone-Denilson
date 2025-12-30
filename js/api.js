const API_URL = "https://api.themoviedb.org/3/movie/popular";
const API_KEY = "b671a69af96ba6bc79ca62d7ae535897";

async function getMovies() {
  try {
    const response = await fetch(`${API_URL}?api_key=${API_KEY}&language=es-ES`);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error al obtener películas", error);
  }
}
