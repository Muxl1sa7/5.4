const BookSchema = require("../schema/book.schema");
const CustomError = require("../error/custom-error");

const getAllBooks = async (req, res, next) => {
  try {
    const books = await BookSchema.find().populate(
      "authorInfo",
      "fulName birthData"
    );

    res.json(books);
  } catch (error) {
    next(error);
  }
};

const getOneBook = async (req, res, next) => {
  try {
    const book = await BookSchema.findById(req.params.id).populate(
      "authorInfo",
      "fulName"
    );

    if (!book) {
      return next(CustomError.NotFound("Book not found"));
    }

    res.json(book);
  } catch (error) {
    next(error);
  }
};

const addBook = async (req, res, next) => {
  try {
    const newBook = await BookSchema.create(req.body);

    res.status(201).json(newBook);
  } catch (error) {
    next(error);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const book = await BookSchema.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!book) {
      return next(CustomError.NotFound("Book not found"));
    }

    res.json(book);
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const book = await BookSchema.findByIdAndDelete(req.params.id);

    if (!book) {
      return next(CustomError.NotFound("Book not found"));
    }

    res.json({ message: "Book deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBooks,
  getOneBook,
  addBook,
  updateBook,
  deleteBook,
};