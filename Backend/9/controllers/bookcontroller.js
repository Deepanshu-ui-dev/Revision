const Book = require("../models/book");

const handleError = (res, error, operation) => {
  console.error(`Failed to ${operation}:`, error);

  const isClientError =
    error.name === "ValidationError" || error.name === "CastError";

  return res
    .status(isClientError ? 400 : 500)
    .json({
      success: false,
      message: isClientError ? error.message : `Failed to ${operation}`,
    });
};

const getallbooks = async (req, res) => {
  try {
    const books = await Book.find();
    return res.status(200).json({ success: true, data: books });
  } catch (error) {
    return handleError(res, error, "fetch books");
  }
};

const getabookbyid = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    return res.status(200).json({ success: true, data: book });
  } catch (error) {
    return handleError(res, error, "fetch book");
  }
};

const addbook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    return res.status(201).json({ success: true, data: book });
  } catch (error) {
    return handleError(res, error, "create book");
  }
};

const updatebook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    return res.status(200).json({ success: true, data: book });
  } catch (error) {
    return handleError(res, error, "update book");
  }
};

const deletebook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    return res.status(200).json({ success: true, data: book });
  } catch (error) {
    return handleError(res, error, "delete book");
  }
};

module.exports = { getallbooks, getabookbyid, addbook, updatebook, deletebook };
