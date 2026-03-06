const { Router } = require("express");

const {
  getAllBooks,
  getOneBook,
  addBook,
  updateBook,
  deleteBook
} = require("../controller/book.controller");

const router = Router();

router.get("/get_all_books", getAllBooks);
router.get("/get_one_book/:id", getOneBook);
router.post("/add_book", addBook);
router.put("/update_book/:id", updateBook);
router.delete("/delete_book/:id", deleteBook);

module.exports = router;