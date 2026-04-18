const { z } = require('zod');

// Inscription publique → crée toujours un admin
const signupSchema = z.object({
  username: z.string().min(2, "Le nom d'utilisateur doit faire au moins 2 caractères"),
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit faire au moins 6 caractères'),
});

const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Le mot de passe est requis'),
});

// Création d'un gouvernant par un admin
const createGouvernantSchema = z.object({
  username: z.string().min(2, "Le nom d'utilisateur doit faire au moins 2 caractères"),
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit faire au moins 6 caractères'),
  hotelId: z.string().min(1, "L'hôtel est requis"),
});

// Modification d'un gouvernant par un admin
const updateGouvernantSchema = z.object({
  username: z.string().min(2, "Le nom d'utilisateur doit faire au moins 2 caractères").optional(),
  email: z.string().email('Email invalide').optional(),
  password: z.string().min(6, 'Le mot de passe doit faire au moins 6 caractères').optional(),
}).refine((data) => Object.keys(data).length > 0, { message: 'Au moins un champ est requis.' });

module.exports = { signupSchema, loginSchema, createGouvernantSchema, updateGouvernantSchema };
