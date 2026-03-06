const AuthorSchema = require("../schema/author.schema");
const CustomError = require("../error/custom-error");

const getAllAuthors = async (req, res, next) => {
  try {
    const authors = await AuthorSchema.find();
    res.json(authors);
  } catch (error) {
    next(error);
  }
};

const getOneAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;

    const author = await AuthorSchema.findById(id);

    if (!author) {
      return next(CustomError.NotFound("Author not found"));
    }

    res.json(author);
  } catch (error) {
    next(error);
  }
};

const addAuthor = async (req, res, next) => {
  try {
    const newAuthor = await AuthorSchema.create(req.body);
    res.status(201).json(newAuthor);
  } catch (error) {
    next(error);
  }
};

const updateAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;

    const author = await AuthorSchema.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!author) {
      return next(CustomError.NotFound("Author not found"));
    }

    res.json(author);
  } catch (error) {
    next(error);
  }
};

const deleteAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;

    const author = await AuthorSchema.findByIdAndDelete(id);

    if (!author) {
      return next(CustomError.NotFound("Author not found"));
    }

    res.json({ message: "Author deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAuthors,
  getOneAuthor,
  addAuthor,
  updateAuthor,
  deleteAuthor,
};