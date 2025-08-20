import jwt from 'jsonwebtoken';
import User from '../models/userMode.js'; // Assure-toi que ce chemin est correct

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token manquant. Accès non autorisé.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Récupère l'utilisateur depuis la base de données avec son rôle
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'Utilisateur non trouvé.' });
    }

    req.user = user; // Attache l'utilisateur à la requête
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalide.' });
  }
};
