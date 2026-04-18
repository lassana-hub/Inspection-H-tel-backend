const { Router } = require('express');
const { validate } = require('../../middleware/validate');
const { createValetSchema, updateValetSchema } = require('./valet.schemas');
const { isAuthenticated, checkHotelAccess } = require('../../middleware/auth');
const ctrl = require('./valet.controller');

// Sous-route d'un hôtel : /hotels/:hotelId/valets
const hotelValetRouter = Router({ mergeParams: true });
hotelValetRouter.get('/', isAuthenticated, ctrl.listValets);
hotelValetRouter.post('/', isAuthenticated, checkHotelAccess, validate(createValetSchema), ctrl.createValet);

// Route directe : /valets/:id
const valetRouter = Router();
valetRouter.put('/:id', isAuthenticated, validate(updateValetSchema), ctrl.updateValet);
valetRouter.delete('/:id', isAuthenticated, ctrl.deleteValet);

module.exports = { hotelValetRouter, valetRouter };
