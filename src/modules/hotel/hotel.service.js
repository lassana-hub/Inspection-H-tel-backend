const Hotel = require('../../models/Hotel');
const Valet = require('../../models/Valet');
const { AppError } = require('../../middleware/errorHandler');

async function getAllHotels() {
  return Hotel.find().sort({ name: 1 });
}

async function getHotelById(id) {
  const hotel = await Hotel.findById(id);
  if (!hotel) throw new AppError(404, 'Hôtel introuvable.');
  return hotel;
}

async function getHotelDetails(id) {
  const hotel = await Hotel.findById(id);
  if (!hotel) throw new AppError(404, 'Hôtel introuvable.');
  const valets = await Valet.find({ hotelId: id }).sort({ lastName: 1 });
  return { ...hotel.toJSON(), valets };
}

async function createHotel(data) {
  return Hotel.create(data);
}

async function updateHotel(id, data) {
  const hotel = await Hotel.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!hotel) throw new AppError(404, 'Hôtel introuvable.');
  return hotel;
}

async function deleteHotel(id) {
  const hotel = await Hotel.findByIdAndDelete(id);
  if (!hotel) throw new AppError(404, 'Hôtel introuvable.');
}

module.exports = { getAllHotels, getHotelById, getHotelDetails, createHotel, updateHotel, deleteHotel };
