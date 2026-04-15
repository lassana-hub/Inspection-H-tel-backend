const Valet = require('../../models/Valet');
const Hotel = require('../../models/Hotel');
const { AppError } = require('../../middleware/errorHandler');

async function getValetsByHotel(hotelId) {
  const hotel = await Hotel.findById(hotelId);
  if (!hotel) throw new AppError(404, 'Hôtel introuvable.');
  return Valet.find({ hotelId }).sort({ lastName: 1, firstName: 1 });
}

async function createValet(hotelId, data) {
  const hotel = await Hotel.findById(hotelId);
  if (!hotel) throw new AppError(404, 'Hôtel introuvable.');
  return Valet.create({ ...data, hotelId });
}

async function updateValet(id, data) {
  const valet = await Valet.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!valet) throw new AppError(404, 'Valet introuvable.');
  return valet;
}

async function deleteValet(id) {
  const valet = await Valet.findByIdAndDelete(id);
  if (!valet) throw new AppError(404, 'Valet introuvable.');
}

module.exports = { getValetsByHotel, createValet, updateValet, deleteValet };
