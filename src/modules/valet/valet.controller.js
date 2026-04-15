const valetService = require('./valet.service');

async function listValets(req, res, next) {
  try {
    const valets = await valetService.getValetsByHotel(req.params.hotelId);
    res.json(valets);
  } catch (err) { next(err); }
}

async function createValet(req, res, next) {
  try {
    const valet = await valetService.createValet(req.params.hotelId, req.body);
    res.status(201).json(valet);
  } catch (err) { next(err); }
}

async function updateValet(req, res, next) {
  try {
    const valet = await valetService.updateValet(req.params.id, req.body);
    res.json(valet);
  } catch (err) { next(err); }
}

async function deleteValet(req, res, next) {
  try {
    await valetService.deleteValet(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = { listValets, createValet, updateValet, deleteValet };
