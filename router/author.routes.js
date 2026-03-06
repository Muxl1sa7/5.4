const { Router } = require("express");

const {
  getAllAuthors,
  getOneAuthor,
  addAuthor,
  updateAuthor,
  deleteAuthor
} = require("../controller/author.controller");

const router = Router();

router.get("/get_all_authors", getAllAuthors);
router.get("/get_one_author/:id", getOneAuthor);
router.post("/add_author", addAuthor);
router.put("/update_author/:id", updateAuthor);
router.delete("/delete_author/:id", deleteAuthor);

module.exports = router;