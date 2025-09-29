// script.js

const API_KEY = 'YOUR_OMDB_API_KEY'; // Replace with your OMDb API key
const searchButton = document.getElementById('searchButton');
const searchInput = document.getElementById('searchInput');
const resultsDiv = document.getElementById('results');
const movieDetailsDiv = document.getElementById('movieDetails');

// Event listener for search button
searchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        searchMovies(searchTerm);
    }
});

// Function to search movies from OMDb API
async function searchMovies(query) {
    try {
        const response = await fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=7b787527`);
        const data = await response.json();
        if (data.Response === "True") {
            displayMovies(data.Search);
        } else {
            resultsDiv.innerHTML = `<p>No movies found. Please try again.</p>`;
        }
    } catch (error) {
        console.error("Error fetching movies:", error);
        resultsDiv.innerHTML = `<p>Something went wrong. Please try again later.</p>`;
    }
}

// Function to display search results (list of movies)
function displayMovies(movies) {
    resultsDiv.innerHTML = ''; // Clear previous results
    movies.forEach(movie => {
        const movieItem = document.createElement('div');
        movieItem.classList.add('movie-item');
        movieItem.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : 'placeholder.jpg'}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>Year: ${movie.Year}</p>
        `;
        movieItem.addEventListener('click', () => fetchMovieDetails(movie.imdbID));
        resultsDiv.appendChild(movieItem);
    });
}

// Function to fetch and display movie details when clicked
async function fetchMovieDetails(id) {
    try {
        const response = await fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=7b787527`);
        const movie = await response.json();
        displayMovieDetails(movie);
    } catch (error) {
        console.error("Error fetching movie details:", error);
        movieDetailsDiv.innerHTML = `<p>Could not load movie details.</p>`;
    }
}

// Function to display movie details
function displayMovieDetails(movie) {
    movieDetailsDiv.innerHTML = `
        <h2>${movie.Title}</h2>
        <p><strong>Genre:</strong> ${movie.Genre}</p>
        <p><strong>Director:</strong> ${movie.Director}</p>
        <p><strong>Plot:</strong> ${movie.Plot}</p>
        <p><strong>Cast:</strong> ${movie.Actors}</p>
    `;
}
