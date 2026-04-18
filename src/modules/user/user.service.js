const uid2 = require('uid2');
const CryptoJS = require('crypto-js');
const User = require('../../models/User');
const { AppError } = require('../../middleware/errorHandler');

function hashPassword(password, salt) {
  return CryptoJS.HmacSHA256(password, salt).toString();
}

function sanitizeUser(user) {
  const obj = user.toObject({ virtuals: false });
  const { password, salt, token, ...rest } = obj;
  return rest;
}

// Inscription publique → crée toujours un admin
async function signup({ username, email, password }) {
  const salt = uid2(16);
  const token = uid2(64);

  const user = await User.create({
    username,
    email,
    password: hashPassword(password, salt),
    salt,
    token,
    role: 'admin',
    hotel: null,
    isAdmin: true,
  });

  const populated = await User.findById(user._id).populate('hotel', '_id name');
  return { token, user: sanitizeUser(populated) };
}

// Création d'un gouvernant par un admin
async function createGouvernant({ username, email, password, hotelId }) {
  const salt = uid2(16);
  const token = uid2(64);

  const user = await User.create({
    username,
    email,
    password: hashPassword(password, salt),
    salt,
    token,
    role: 'gouvernant',
    hotel: hotelId,
    isAdmin: false,
  });

  const populated = await User.findById(user._id).populate('hotel', '_id name');
  return sanitizeUser(populated);
}

async function login({ email, password }) {
  const user = await User.findOne({ email }).populate('hotel', '_id name');
  if (!user) throw new AppError(401, 'Email ou mot de passe incorrect.');

  const hash = hashPassword(password, user.salt);
  if (hash !== user.password) throw new AppError(401, 'Email ou mot de passe incorrect.');

  user.token = uid2(64);
  await user.save();

  return { token: user.token, user: sanitizeUser(user) };
}

async function logout(userId) {
  await User.findByIdAndUpdate(userId, { token: uid2(64) });
}

async function getMe(userId) {
  const user = await User.findById(userId)
    .populate('hotel', '_id name')
    .select('-password -salt -token');
  if (!user) throw new AppError(404, 'Utilisateur introuvable.');
  return user;
}

async function getGouvernantsByHotel(hotelId) {
  return User.find({ role: 'gouvernant', hotel: hotelId })
    .populate('hotel', '_id name')
    .select('-password -salt -token');
}

async function updateGouvernantUser(id, { username, email, password }) {
  const user = await User.findOne({ _id: id, role: 'gouvernant' });
  if (!user) throw new AppError(404, 'Gouvernant introuvable.');

  if (username) user.username = username;
  if (email) user.email = email;
  if (password) {
    user.salt = uid2(16);
    user.password = hashPassword(password, user.salt);
  }

  await user.save();
  return sanitizeUser(await User.findById(user._id).populate('hotel', '_id name'));
}

async function deleteGouvernantUser(id) {
  const user = await User.findOne({ _id: id, role: 'gouvernant' });
  if (!user) throw new AppError(404, 'Gouvernant introuvable.');
  await user.deleteOne();
}

module.exports = { signup, login, logout, getMe, createGouvernant, getGouvernantsByHotel, updateGouvernantUser, deleteGouvernantUser };
