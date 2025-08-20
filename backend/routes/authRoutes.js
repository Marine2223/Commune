import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// Route de test
router.get('/test', (req, res) => {
  res.send('Auth route fonctionne');
});

// Routes d'inscription et de connexion
router.post('/register', register);
router.post('/login', login);

export default router;
