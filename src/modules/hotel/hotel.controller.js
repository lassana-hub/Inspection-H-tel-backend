const hotelService = require('./hotel.service');

async function listHotels(req, res, next) {
  try {
    const hotels = await hotelService.getAllHotels();
    res.json(hotels);
  } catch (err) { next(err); }
}

async function getHotel(req, res, next) {
  try {
    const hotel = await hotelService.getHotelDetails(req.params.id);
    res.json(hotel);
  } catch (err) { next(err); }
}

async function createHotel(req, res, next) {
  try {
    const hotel = await hotelService.createHotel(req.body);
    res.status(201).json(hotel);
  } catch (err) { next(err); }
}

async function updateHotel(req, res, next) {
  try {
    const hotel = await hotelService.updateHotel(req.params.id, req.body);
    res.json(hotel);
  } catch (err) { next(err); }
}

async function deleteHotel(req, res, next) {
  try {
    await hotelService.deleteHotel(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = { listHotels, getHotel, createHotel, updateHotel, deleteHotel };
