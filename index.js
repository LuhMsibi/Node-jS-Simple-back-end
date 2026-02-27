const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
// Middleware to parse JSON
app.use(express.json());



app.post("/sort", (req, res) => {
  const { data } = req.body;

  if (!data || typeof data !== "string") {
    return res.status(400).json({
      error: "Please provide a valid string in the 'data' field."
    });
  }

  const sortedArray = data
    .split("")
    .sort((a, b) => a.localeCompare(b));

  res.json({
    word: sortedArray
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});