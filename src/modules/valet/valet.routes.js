const { Router } = require('express');
const { validate } = require('../../middleware/validate');
const { createValetSchema, updateValetSchema } = require('./valet.schemas');
const ctrl = require('./valet.controller');

// Sous-route d'un hôtel : /hotels/:hotelId/valets
const hotelValetRouter = Router({ mergeParams: true });
hotelValetRouter.get('/', ctrl.listValets);
hotelValetRouter.post('/', validate(createValetSchema), ctrl.createValet);

// Route directe : /valets/:id
const valetRouter = Router();
valetRouter.put('/:id', validate(updateValetSchema), ctrl.updateValet);
valetRouter.delete('/:id', ctrl.deleteValet);

module.exports = { hotelValetRouter, valetRouter };
