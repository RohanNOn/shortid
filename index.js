const express = require("express");
const URL=require('./models/url')
const app = express();
const router = require('./routes/url');
const connectDb = require('./connect');

// Middleware
app.use(express.json());

// Routes
app.use("/url", router);

app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    }
  );

  res.redirect(entry.redirectURL);
});
// DB connection
connectDb('mongodb://127.0.0.1:27017/shortgen')
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});