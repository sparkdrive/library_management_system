const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const mongoose = require("mongoose");

const usersRouter = require("./routes/user");
const booksRouter = require("./routes/books");

const app = express();
const PORT = 8081;

app.use(express.json());

// Connect Mongoose to MongoDB Atlas (stays open for your routes)
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB Atlas via Mongoose!"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Home Page :-)",
  });
});

app.use("/user", usersRouter);
app.use("/books", booksRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});