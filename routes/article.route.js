const express = require("express");
const { validateArticle } = require("../middlewares/validate.js");

const {
  postArticle,
  getAllArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById,
} = require("../controllers/article.controller.js");
const requireAuth = require("../middlewares/requireAuth.js");

const router = express.Router();

router.post("/articles", validateArticle, requireAuth, postArticle);

router.get("/articles", requireAuth, getAllArticle);

router.get("/articles/:id", requireAuth, getArticleById);

router.put("/articles/:id", validateArticle, requireAuth, updateArticleById);

router.delete("/articles/:id", requireAuth, deleteArticleById);

module.exports = router;
