export const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
      return next(); // L'utilisateur est admin, continue à la route
    } else {
      return res.status(403).json({ message: 'Accès interdit. L\'utilisateur n\'est pas admin.' });
    }
  };
  