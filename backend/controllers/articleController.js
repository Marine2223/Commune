import Article from '../models/articleMode.js';

export const createArticle = async (req, res) => {
  try {
    const { title, imageUrl, content } = req.body;
    const article = new Article({ title, imageUrl, content });
    await article.save();
    res.status(201).json(article);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la création.' });
  }
};

export const getArticles = async (req, res) => {
  const articles = await Article.find().sort({ createdAt: -1 });
  res.json(articles);
};

export const getArticleById = async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) return res.status(404).json({ message: 'Article non trouvé' });
  res.json(article);
};
