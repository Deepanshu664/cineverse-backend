const express = require("express");
const cors = require("cors");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://cine-verse-movie-app-lhat.vercel.app",
      "https://cine-verse-movie-app-lhat-2z8efh8w3.vercel.app",
    ],
    methods: ["GET"],
  })
);
const API_KEY = process.env.TMDB_API_KEY;
const cache = new Map();
const CACHE_TIME = 5 * 60 * 1000; // 5 minutes
const BASE_URL = "https://api.themoviedb.org/3";

// Generic Function
async function fetchTMDB(endpoint) {
  const cached = cache.get(endpoint);

  if (cached && Date.now() - cached.time < CACHE_TIME) {
    return cached.data;
  }

  const response = await fetch(
    `${BASE_URL}${endpoint}${endpoint.includes("?") ? "&" : "?"}api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("TMDB API Error");
  }

  const data = await response.json();

  cache.set(endpoint, {
    data,
    time: Date.now(),
  });

  return data;
}

// Home
app.get("/", (req, res) => {
  res.send("🎬 CineVerse Backend Running");
});

// Trending
app.get("/movies/trending", async (req, res) => {
  try {
    res.json(await fetchTMDB("/trending/movie/week"));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Popular
app.get("/movies/popular", async (req, res) => {
  try {
    res.json(await fetchTMDB("/movie/popular"));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upcoming
app.get("/movies/upcoming", async (req, res) => {
  try {
    res.json(await fetchTMDB("/movie/upcoming"));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Now Playing
app.get("/movies/now-playing", async (req, res) => {
  try {
    res.json(await fetchTMDB("/movie/now_playing"));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Top Rated
app.get("/movies/top-rated", async (req, res) => {
  try {
    res.json(await fetchTMDB("/movie/top_rated"));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Movie Details
app.get("/movie/:id", async (req, res) => {
  try {
    res.json(await fetchTMDB(`/movie/${req.params.id}`));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Movie Credits
app.get("/movie/:id/credits", async (req, res) => {
  try {
    res.json(await fetchTMDB(`/movie/${req.params.id}/credits`));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Movie Videos
app.get("/movie/:id/videos", async (req, res) => {
  try {
    res.json(await fetchTMDB(`/movie/${req.params.id}/videos`));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Similar Movies
app.get("/movie/:id/similar", async (req, res) => {
  try {
    res.json(await fetchTMDB(`/movie/${req.params.id}/similar`));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search Movies
app.get("/search", async (req, res) => {
  try {
    const query = encodeURIComponent(req.query.query);
    res.json(await fetchTMDB(`/search/movie?query=${query}`));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Movies By Genre
app.get("/genre/:id", async (req, res) => {
  try {
    res.json(
      await fetchTMDB(`/discover/movie?with_genres=${req.params.id}`)
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});