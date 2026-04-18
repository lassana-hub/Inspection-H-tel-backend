const userService = require('./user.service');

async function signup(req, res, next) {
  try {
    const result = await userService.signup(req.body);
    res.status(201).json(result);
  } catch (err) { next(err); }
}

async function login(req, res, next) {
  try {
    const result = await userService.login(req.body);
    res.json(result);
  } catch (err) { next(err); }
}

async function logout(req, res, next) {
  try {
    await userService.logout(req.user._id);
    res.json({ message: 'Déconnexion réussie.' });
  } catch (err) { next(err); }
}

async function getMe(req, res, next) {
  try {
    const user = await userService.getMe(req.user._id);
    res.json(user);
  } catch (err) { next(err); }
}

async function createGouvernant(req, res, next) {
  try {
    const gouvernant = await userService.createGouvernant(req.body);
    res.status(201).json(gouvernant);
  } catch (err) { next(err); }
}

async function listGouvernants(req, res, next) {
  try {
    const { hotelId } = req.query;
    if (!hotelId) return res.status(400).json({ error: 'hotelId est requis.' });
    const gouvernants = await userService.getGouvernantsByHotel(hotelId);
    res.json(gouvernants);
  } catch (err) { next(err); }
}

async function updateGouvernant(req, res, next) {
  try {
    const gouvernant = await userService.updateGouvernantUser(req.params.id, req.body);
    res.json(gouvernant);
  } catch (err) { next(err); }
}

async function deleteGouvernant(req, res, next) {
  try {
    await userService.deleteGouvernantUser(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = { signup, login, logout, getMe, createGouvernant, listGouvernants, updateGouvernant, deleteGouvernant };
