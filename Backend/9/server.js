require("dotenv").config();

const express = require("express");
const connectToDB = require("./database/db");

const app = express();

// Middleware
app.use(express.json());
app.use("/api/books", require("./routes/booksroutes"));

// Home route
app.get("/", (req, res) => {
  res.send("Hello World");
});

const PORT = process.env.PORT || 3000;

// Connect database and start server
const startServer = async () => {
  try {
    await connectToDB();

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
