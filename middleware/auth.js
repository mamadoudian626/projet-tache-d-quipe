const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.auth = async (req, res, next) => {
  const token = req.cookies.token; // <-- lire dans cookie

  if (!token) return res.status(401).json({ error: 'Accès refusé, token manquant' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ error: 'Utilisateur non trouvé' });

    req.user = user; 
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token invalide' });
  }
};
exports.requireRole = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: 'Accès interdit : rôle insuffisant' });
    }
    next();
  };
};
