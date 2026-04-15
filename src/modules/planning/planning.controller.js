const service = require('./planning.service');

// ─── WEEKLY PLANNING ─────────────────────────────────────────────────────────

async function listPlannings(req, res, next) {
  try {
    const plannings = await service.getPlanningsByHotel(req.params.hotelId);
    res.json(plannings);
  } catch (err) { next(err); }
}

async function getPlanning(req, res, next) {
  try {
    const planning = await service.getPlanningById(req.params.id);
    res.json(planning);
  } catch (err) { next(err); }
}

async function createPlanning(req, res, next) {
  try {
    const planning = await service.createPlanning(req.params.hotelId, req.body);
    res.status(201).json(planning);
  } catch (err) { next(err); }
}

async function updateGouvernant(req, res, next) {
  try {
    const planning = await service.updateGouvernant(req.params.id, req.body);
    res.json(planning);
  } catch (err) { next(err); }
}

async function deletePlanning(req, res, next) {
  try {
    await service.deletePlanning(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
}

async function analyzeWeekly(req, res, next) {
  try {
    const analysis = await service.analyzeWeeklyStaffing(req.params.id);
    res.json(analysis);
  } catch (err) { next(err); }
}

// ─── DAILY PLAN ──────────────────────────────────────────────────────────────

async function getDailyPlan(req, res, next) {
  try {
    const dp = await service.getDailyPlanById(req.params.dailyPlanId);
    res.json(dp);
  } catch (err) { next(err); }
}

async function upsertDailyPlan(req, res, next) {
  try {
    const date = req.query.date || req.body.date;
    if (!date) {
      return res.status(400).json({ error: 'La date est requise (?date=YYYY-MM-DD)' });
    }
    const dp = await service.upsertDailyPlan(req.params.id, date, req.body);
    res.json(dp);
  } catch (err) { next(err); }
}

async function deleteDailyPlan(req, res, next) {
  try {
    await service.deleteDailyPlan(req.params.dailyPlanId);
    res.status(204).send();
  } catch (err) { next(err); }
}

async function analyzeDaily(req, res, next) {
  try {
    const analysis = await service.analyzeDailyStaffing(req.params.dailyPlanId);
    res.json(analysis);
  } catch (err) { next(err); }
}

// ─── VALET SCHEDULE ──────────────────────────────────────────────────────────

async function addValetToDay(req, res, next) {
  try {
    const schedule = await service.addValetToDay(req.params.dailyPlanId, req.body);
    res.status(201).json(schedule);
  } catch (err) { next(err); }
}

async function updateValetSchedule(req, res, next) {
  try {
    const schedule = await service.updateValetSchedule(req.params.scheduleId, req.body);
    res.json(schedule);
  } catch (err) { next(err); }
}

async function removeValetFromDay(req, res, next) {
  try {
    await service.removeValetFromDay(req.params.scheduleId);
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = {
  listPlannings, getPlanning, createPlanning, deletePlanning, updateGouvernant, analyzeWeekly,
  getDailyPlan, upsertDailyPlan, deleteDailyPlan, analyzeDaily,
  addValetToDay, updateValetSchedule, removeValetFromDay,
};
