const Joi = require("joi");

const articleValidationSchema = Joi.object({
  title: Joi.string().min(5).max(100).required(),
  content: Joi.string().min(10).max(200).required(),
  author: Joi.string().optional(),
  comment: Joi.string().min(5).max(20).required(),
});

const validateArticle = (req, res, next) => {
  const { error } = articleValidationSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

module.exports = { validateArticle };
