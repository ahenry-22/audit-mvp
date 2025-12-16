const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://newsapi.org/v2/top-headlines", {
      params: {
        language: "en",
        country: "us",
        category: "business",
        pageSize: 25,
        apiKey: process.env.NEWS_API_KEY,
      },
    });

    res.render("resources", {
      articles: response.data.articles,
    });
  } catch (e) {
    res.render("error");
  }
});

module.exports = router;
