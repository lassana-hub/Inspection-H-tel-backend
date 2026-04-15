const { z } = require('zod');

const durationField = z.number().int().min(1, 'La durée doit être au moins 1 minute');

const hotelFields = {
  name:    z.string().min(1, 'Le nom est requis'),
  address: z.string().optional(),
  roomsT1: z.number().int().min(0).default(0),
  roomsT2: z.number().int().min(0).default(0),
  roomsT3: z.number().int().min(0).default(0),
  roomsT4: z.number().int().min(0).default(0),
  roomsT5: z.number().int().min(0).default(0),
  dureeDepartT1:         durationField.default(35),
  dureeDepartT2:         durationField.default(45),
  dureeDepartT3:         durationField.default(55),
  dureeDepartT4:         durationField.default(65),
  dureeDepartT5:         durationField.default(75),
  dureeChangementDrapT1: durationField.default(25),
  dureeChangementDrapT2: durationField.default(30),
  dureeChangementDrapT3: durationField.default(35),
  dureeChangementDrapT4: durationField.default(45),
  dureeChangementDrapT5: durationField.default(55),
  dureeRecoucheT1:       durationField.default(15),
  dureeRecoucheT2:       durationField.default(20),
  dureeRecoucheT3:       durationField.default(25),
  dureeRecoucheT4:       durationField.default(30),
  dureeRecoucheT5:       durationField.default(35),
};

const createHotelSchema = z.object(hotelFields).refine(
  (data) => ['T1', 'T2', 'T3', 'T4', 'T5'].some((t) => (data[`rooms${t}`] || 0) > 0),
  { message: 'Au moins un type de chambre doit avoir un nombre de chambres supérieur à 0.' }
);

const updateHotelSchema = z.object({
  name:    z.string().min(1).optional(),
  address: z.string().optional(),
  roomsT1: z.number().int().min(0).optional(),
  roomsT2: z.number().int().min(0).optional(),
  roomsT3: z.number().int().min(0).optional(),
  roomsT4: z.number().int().min(0).optional(),
  roomsT5: z.number().int().min(0).optional(),
  dureeDepartT1:         durationField.optional(),
  dureeDepartT2:         durationField.optional(),
  dureeDepartT3:         durationField.optional(),
  dureeDepartT4:         durationField.optional(),
  dureeDepartT5:         durationField.optional(),
  dureeChangementDrapT1: durationField.optional(),
  dureeChangementDrapT2: durationField.optional(),
  dureeChangementDrapT3: durationField.optional(),
  dureeChangementDrapT4: durationField.optional(),
  dureeChangementDrapT5: durationField.optional(),
  dureeRecoucheT1:       durationField.optional(),
  dureeRecoucheT2:       durationField.optional(),
  dureeRecoucheT3:       durationField.optional(),
  dureeRecoucheT4:       durationField.optional(),
  dureeRecoucheT5:       durationField.optional(),
});

module.exports = { createHotelSchema, updateHotelSchema };
