const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  Bookauthor: {
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
});




// Create Model
const Book = mongoose.model("Book", BookSchema);

module.exports = Book;
