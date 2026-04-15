const { Router } = require('express');
const { validate } = require('../../middleware/validate');
const {
  createPlanningSchema,
  dailyRoomsSchema,
  addValetToDaySchema,
  updateValetScheduleSchema,
  updateGouvernantSchema,
} = require('./planning.schemas');
const ctrl = require('./planning.controller');

// ─── Sous-route d'un hôtel : /hotels/:hotelId/plannings ──────────────────────
const hotelPlanningRouter = Router({ mergeParams: true });
hotelPlanningRouter.get('/', ctrl.listPlannings);
hotelPlanningRouter.post('/', validate(createPlanningSchema), ctrl.createPlanning);

// ─── /plannings ──────────────────────────────────────────────────────────────
const planningRouter = Router();
planningRouter.get('/:id', ctrl.getPlanning);
planningRouter.delete('/:id', ctrl.deletePlanning);
// Modifier gouvernant : PATCH /plannings/:id/gouvernant
planningRouter.patch('/:id/gouvernant', validate(updateGouvernantSchema), ctrl.updateGouvernant);
// Modifier/créer un jour : PUT /plannings/:id/days?date=YYYY-MM-DD
planningRouter.put('/:id/days', validate(dailyRoomsSchema), ctrl.upsertDailyPlan);
// Analyse de la semaine
planningRouter.get('/:id/analyse', ctrl.analyzeWeekly);

// ─── /daily-plans ────────────────────────────────────────────────────────────
const dailyPlanRouter = Router();
dailyPlanRouter.get('/:dailyPlanId', ctrl.getDailyPlan);
dailyPlanRouter.delete('/:dailyPlanId', ctrl.deleteDailyPlan);
// Analyse effectifs d'un jour
dailyPlanRouter.get('/:dailyPlanId/analyse', ctrl.analyzeDaily);
// Gérer les valets d'un jour
dailyPlanRouter.post('/:dailyPlanId/valets', validate(addValetToDaySchema), ctrl.addValetToDay);
dailyPlanRouter.put('/valets/:scheduleId', validate(updateValetScheduleSchema), ctrl.updateValetSchedule);
dailyPlanRouter.delete('/valets/:scheduleId', ctrl.removeValetFromDay);

module.exports = { hotelPlanningRouter, planningRouter, dailyPlanRouter };
