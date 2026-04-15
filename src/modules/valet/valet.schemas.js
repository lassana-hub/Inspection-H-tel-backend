const { z } = require('zod');

const phoneRegex = /^[+\d\s\-().]{6,20}$/;

const createValetSchema = z.object({
  firstName: z.string().min(1, 'Le prénom est requis'),
  lastName:  z.string().min(1, 'Le nom est requis'),
  phone:     z.string().regex(phoneRegex, 'Numéro de téléphone invalide').optional().or(z.literal('')),
  workHours: z.number().int().refine((v) => [4, 5, 6].includes(v), {
    message: 'Les heures de contrat doivent être 4, 5 ou 6',
  }).default(5),
});

const updateValetSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName:  z.string().min(1).optional(),
  phone:     z.string().regex(phoneRegex, 'Numéro de téléphone invalide').optional().or(z.literal('')),
  workHours: z.number().int().refine((v) => [4, 5, 6].includes(v)).optional(),
});

module.exports = { createValetSchema, updateValetSchema };
