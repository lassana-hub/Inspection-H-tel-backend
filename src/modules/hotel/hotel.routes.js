const { Router } = require('express');
const { validate } = require('../../middleware/validate');
const { createHotelSchema, updateHotelSchema } = require('./hotel.schemas');
const { isAuthenticated, isAdmin } = require('../../middleware/auth');
const ctrl = require('./hotel.controller');

const router = Router();

router.get('/', ctrl.listHotels);
router.get('/:id', ctrl.getHotel);
router.post('/', isAuthenticated, isAdmin, validate(createHotelSchema), ctrl.createHotel);
router.put('/:id', isAuthenticated, isAdmin, validate(updateHotelSchema), ctrl.updateHotel);
router.delete('/:id', isAuthenticated, isAdmin, ctrl.deleteHotel);

module.exports = router;
