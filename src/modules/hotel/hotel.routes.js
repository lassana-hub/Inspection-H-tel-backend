const { Router } = require('express');
const { validate } = require('../../middleware/validate');
const { createHotelSchema, updateHotelSchema } = require('./hotel.schemas');
const ctrl = require('./hotel.controller');

const router = Router();

router.get('/', ctrl.listHotels);
router.get('/:id', ctrl.getHotel);
router.post('/', validate(createHotelSchema), ctrl.createHotel);
router.put('/:id', validate(updateHotelSchema), ctrl.updateHotel);
router.delete('/:id', ctrl.deleteHotel);

module.exports = router;
