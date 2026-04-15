const { ZodError } = require('zod');

class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

function errorHandler(err, _req, res, _next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Données invalides',
      details: err.errors.map((e) => ({
        champ: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // Erreur unicité MongoDB
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Un enregistrement avec ces données existe déjà.' });
  }

  // Erreur de cast ObjectId invalide
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Identifiant invalide.' });
  }

  console.error('[Erreur serveur]', err);
  res.status(500).json({ error: 'Erreur serveur interne.' });
}

module.exports = { AppError, errorHandler };
