const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend çalışıyor ✅");
});

app.get("/api/repos/:username", async (req, res) => {
  const { username } = req.params;

  try {
    const response = await axios.get(
      `https://api.github.com/users/${username}/repos`,
      {
        params: {
          per_page: 10,
          sort: "updated",
        },
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: "application/vnd.github.v3+json",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      message: error.response?.data?.message || error.message,
    });
  }
});

app.get("/api/weather/:city", async (req, res) => {
  const { city } = req.params;

  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: process.env.OPENWEATHER_API_KEY,
          units: "metric",
          lang: "tr",
        },
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      message: error.response?.data?.message || error.message,
    });
  }
});

app.get("/api/news", async (req, res) => {
  try {
    const response = await axios.get(
      "https://newsapi.org/v2/top-headlines",
      {
        params: {
          sources: "techcrunch",
          apiKey: process.env.NEWS_API_KEY,
        },
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      message: error.response?.data?.message || error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
