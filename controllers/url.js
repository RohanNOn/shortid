const URL = require("../models/url");
const shortid = require("shortid");

async function handleGenerateNewShortUrl(req, res) {
  try {
    const body = req.body;

    if (!body.url) {
      return res.status(400).json({ error: "URL is required" });
    }

    const shortID = shortid();

    await URL.create({
      shortId: shortID,
      redirectURL: body.url,
      visitHistory: [],
    });

    return res.json({ shortId: shortID });

  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}

module.exports = {
  handleGenerateNewShortUrl,
};