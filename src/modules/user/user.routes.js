const { Router } = require('express');
const { validate } = require('../../middleware/validate');
const { signupSchema, loginSchema, createGouvernantSchema, updateGouvernantSchema } = require('./user.schemas');
const { isAuthenticated, isAdmin } = require('../../middleware/auth');
const ctrl = require('./user.controller');

const router = Router();

router.post('/signup', validate(signupSchema), ctrl.signup);
router.post('/login', validate(loginSchema), ctrl.login);
router.post('/logout', isAuthenticated, ctrl.logout);
router.get('/me', isAuthenticated, ctrl.getMe);

// Admin seulement : CRUD gouvernants
router.post('/gouvernants', isAuthenticated, isAdmin, validate(createGouvernantSchema), ctrl.createGouvernant);
router.get('/gouvernants', isAuthenticated, isAdmin, ctrl.listGouvernants);
router.put('/gouvernants/:id', isAuthenticated, isAdmin, validate(updateGouvernantSchema), ctrl.updateGouvernant);
router.delete('/gouvernants/:id', isAuthenticated, isAdmin, ctrl.deleteGouvernant);

module.exports = router;
