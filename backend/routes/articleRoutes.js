import express from 'express';
import { createArticle, getArticles, getArticleById } from '../controllers/articleController.js';
import { protect } from '../middleware/authMiddleware.js'; // Importer 'protect' depuis le middleware
import { isAdmin } from '../middleware/isAdmin.js'; // Importer 'isAdmin' depuis son fichier

const router = express.Router();

// Route protégée pour créer un article (uniquement pour l'admin)
router.post('/', protect, isAdmin, createArticle);

// Route pour récupérer tous les articles
router.get('/', getArticles);

// Route pour récupérer un article spécifique par son ID
router.get('/:id', getArticleById);

export default router;
