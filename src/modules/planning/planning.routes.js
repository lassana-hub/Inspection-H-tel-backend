const { Router } = require('express');
const { validate } = require('../../middleware/validate');
const {
  createPlanningSchema,
  dailyRoomsSchema,
  addValetToDaySchema,
  updateValetScheduleSchema,
  updateGouvernantSchema,
} = require('./planning.schemas');
const { isAuthenticated, checkHotelAccess } = require('../../middleware/auth');
const ctrl = require('./planning.controller');

// ─── Sous-route d'un hôtel : /hotels/:hotelId/plannings ──────────────────────
const hotelPlanningRouter = Router({ mergeParams: true });
hotelPlanningRouter.get('/', isAuthenticated, ctrl.listPlannings);
hotelPlanningRouter.post('/', isAuthenticated, checkHotelAccess, validate(createPlanningSchema), ctrl.createPlanning);

// ─── /plannings ──────────────────────────────────────────────────────────────
const planningRouter = Router();
planningRouter.get('/:id', isAuthenticated, ctrl.getPlanning);
planningRouter.delete('/:id', isAuthenticated, ctrl.deletePlanning);
planningRouter.patch('/:id/gouvernant', isAuthenticated, validate(updateGouvernantSchema), ctrl.updateGouvernant);
planningRouter.put('/:id/days', isAuthenticated, validate(dailyRoomsSchema), ctrl.upsertDailyPlan);
planningRouter.get('/:id/analyse', isAuthenticated, ctrl.analyzeWeekly);

// ─── /daily-plans ────────────────────────────────────────────────────────────
const dailyPlanRouter = Router();
dailyPlanRouter.get('/:dailyPlanId', isAuthenticated, ctrl.getDailyPlan);
dailyPlanRouter.delete('/:dailyPlanId', isAuthenticated, ctrl.deleteDailyPlan);
dailyPlanRouter.get('/:dailyPlanId/analyse', isAuthenticated, ctrl.analyzeDaily);
dailyPlanRouter.post('/:dailyPlanId/valets', isAuthenticated, validate(addValetToDaySchema), ctrl.addValetToDay);
dailyPlanRouter.put('/valets/:scheduleId', isAuthenticated, validate(updateValetScheduleSchema), ctrl.updateValetSchedule);
dailyPlanRouter.delete('/valets/:scheduleId', isAuthenticated, ctrl.removeValetFromDay);

module.exports = { hotelPlanningRouter, planningRouter, dailyPlanRouter };
