const User = require('../models/User');
const { AppError } = require('./errorHandler');

async function isAuthenticated(req, _res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return next(new AppError(401, 'Authentification requise.'));

    const token = authHeader.replace('Bearer ', '').trim();
    const user = await User.findOne({ token }).populate('hotel', '_id name');
    if (!user) return next(new AppError(401, 'Token invalide ou expiré.'));

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}

function isAdmin(req, _res, next) {
  if (req.user?.role !== 'admin') {
    return next(new AppError(403, 'Accès réservé aux administrateurs.'));
  }
  next();
}

function checkHotelAccess(req, _res, next) {
  if (req.user.role === 'admin') return next();

  const hotelId = req.params.hotelId;
  if (!req.user.hotel || req.user.hotel._id.toString() !== hotelId) {
    return next(new AppError(403, "Vous n'avez accès qu'à votre hôtel."));
  }
  next();
}

module.exports = { isAuthenticated, isAdmin, checkHotelAccess };
