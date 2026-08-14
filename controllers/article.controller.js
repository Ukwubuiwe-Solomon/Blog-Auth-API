const { validateArticle } = require("../middlewares/validate.js");
const ArticleModel = require("../models/article.model.js");
const userModel = require("../models/user.model.js");

// BONUS: Search articles by keyword using $text index
//URL: GET /articles/search?q=keyword

const postArticle = async (req, res, next) => {
  try {
    const article = new ArticleModel({
      title: req.body.title,
      content: req.body.content,
      comment: req.body.comment,
      author: req.user._id,
    });
    await article.save();
    res.status(201).json(article);
  } catch (error) {
    next(error);
  }
};

const getAllArticle = async (req, res, next) => {
  const { limit = 10, page = 1 } = req.query;
  const skip = (page - 1) * limit;

  try {
    const searchQuery = req.query.q;
    let query = {};
    if (searchQuery) {
      query = {
        $or: [
          { title: { $regex: searchQuery, $options: "i" } },
          { content: { $regex: searchQuery, $options: "i" } },
        ],
      };
    }
    const articles = await ArticleModel.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    return res.status(200).json({
      message: "Articles Fetched",
      data: articles,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

const getArticleById = async (req, res, next) => {
  try {
    const article = await ArticleModel.findById(req.params.id);

    if (!article) {
      return res
        .status(404)
        .json({ message: `Article with ${req.params.id} not found` });
    }

    return res.status(200).json({
      message: "Article found",
      data: article,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

const updateArticleById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const article = await ArticleModel.findById(id);
    if (!article)
      return res.status(404).json({ error: "Article post not found" });

    if (article.id !== id) {
      return res
        .status(403)
        .json({ error: "Unauthorized: You can only edit your own posts" });
    }
    const updatedArticle = await ArticleModel.findByIdAndUpdate(
      id,
      { ...req.body },
      { new: true, runValidators: true },
    );

    if (!updatedArticle) {
      return res.status(404).json({ message: "UpdatedArticle Not Found" });
    }
    return res.status(200).json({
      message: "Article Updated",
      data: updatedArticle,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

const deleteArticleById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const article = await ArticleModel.findById(id);
    if (!article)
      return res.status(404).json({ error: "Article post not found" });

    if (article.id !== id) {
      return res
        .status(403)
        .json({ error: "Unauthorized: You can only delete your own posts" });
    }
    const articleDeleted = await ArticleModel.findByIdAndDelete(id);

    if (!articleDeleted) {
      return res.status(404).json({ message: "Article Not Found" });
    }
    return res.status(200).json({ message: "Article Deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postArticle,
  getAllArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById,
};
