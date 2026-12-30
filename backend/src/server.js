const express = require("express");

//cors
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/login", (req, res) => {
  res.json({ message: "Login endpoint" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
