const { z } = require('zod');

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

const createPlanningSchema = z.object({
  weekStartDate: z.string().regex(dateRegex, 'Format attendu : YYYY-MM-DD (lundi)'),
  gouvernantNom: z.string().optional(),
});

const dailyRoomsSchema = z.object({
  departsT1: z.number().int().min(0).optional(),
  departsT2: z.number().int().min(0).optional(),
  departsT3: z.number().int().min(0).optional(),
  departsT4: z.number().int().min(0).optional(),
  departsT5: z.number().int().min(0).optional(),
  changementDrapT1: z.number().int().min(0).optional(),
  changementDrapT2: z.number().int().min(0).optional(),
  changementDrapT3: z.number().int().min(0).optional(),
  changementDrapT4: z.number().int().min(0).optional(),
  changementDrapT5: z.number().int().min(0).optional(),
  recouchesT1: z.number().int().min(0).optional(),
  recouchesT2: z.number().int().min(0).optional(),
  recouchesT3: z.number().int().min(0).optional(),
  recouchesT4: z.number().int().min(0).optional(),
  recouchesT5: z.number().int().min(0).optional(),
  arrivees: z.number().int().min(0).optional(),
});

const addValetToDaySchema = z.object({
  valetId: z.string().min(1, 'ID valet requis'),
  workHours: z.number().int().refine((v) => [4, 5, 6].includes(v), {
    message: 'Les heures de travail doivent être 4, 5 ou 6',
  }),
  status: z.enum(['P', 'R', 'AA', 'CP']).default('P'),
});

const updateValetScheduleSchema = z.object({
  workHours: z.number().int().refine((v) => [4, 5, 6].includes(v)).optional(),
  status: z.enum(['P', 'R', 'AA', 'CP']).optional(),
});

const updateGouvernantSchema = z.object({
  gouvernantNom: z.string().optional(),
  gouvernantStatuts: z.array(z.enum(['P', 'R', 'AA', 'CP'])).length(7).optional(),
});

module.exports = {
  createPlanningSchema,
  dailyRoomsSchema,
  addValetToDaySchema,
  updateValetScheduleSchema,
  updateGouvernantSchema,
};
