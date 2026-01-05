const express = require("express");
const app = express();
const port = 4000;

let books = [];

app.use(express.json());

app.get("/books", (req, res) => {
  const minRating = Number(req.query.minRating);
  if (minRating) {
    res.send(books.filter((b) => b.rating >= minRating));
  } else {
    res.send(books);
  }
});

app.post("/books", (req, res) => {
  if (!req.body.title || !req.body.author) {
    return res.status(400).send({ message: "pls add title or author" });
  }

  if (
    !Number.isFinite(req.body.rating) ||
    !(req.body.rating >= 1 && req.body.rating <= 5)
  ) {
    return res.status(400).send({ message: "pls add rating" });
  }

  const newBooks = {
    id: Date.now(),
    title: req.body.title,
    author: req.body.author,
    rating: req.body.rating,
  };

  books.push(newBooks);

  res.status(201).json(newBooks);
});

app.patch("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const newRating = req.body.rating;

  if (!Number.isFinite(newRating) || !(newRating >= 1 && newRating <= 5)) {
    return res.status(400).send({ message: "Rating must be between 1 and 5" });
  }

  const book = books.find((b) => b.id === id);

  if (book) {
    book.rating = newRating;
    res.status(200).json(book);
  } else {
    return res.status(404).send({ message: "This book was not found." });
  }
});

app.listen(port, () => {
  console.log(`Server is running! on port ${port}`);
});
