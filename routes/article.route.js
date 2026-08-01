const express = require("express");
const { validateArticle } = require("../middlewares/validate.js");

const {
  postArticle,
  getAllArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById,
} = require("../controllers/article.controller.js");

const router = express.Router();

router.post("/articles", validateArticle, postArticle);

router.get("/articles", getAllArticle);

router.get("/articles/:id", getArticleById);

router.put("/articles/:id", validateArticle, updateArticleById);

router.delete("/articles/:id", deleteArticleById);

module.exports = router;
