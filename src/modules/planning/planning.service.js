const WeeklyPlanning = require('../../models/WeeklyPlanning');
const DailyPlan = require('../../models/DailyPlan');
const ValetSchedule = require('../../models/ValetSchedule');
const Valet = require('../../models/Valet');
const Hotel = require('../../models/Hotel');
const { AppError } = require('../../middleware/errorHandler');
const { computeMinutesNeeded, computeMinutesAvailable } = require('../../utils/cleaningTimes');

function parseDate(str) {
  const d = new Date(str + 'T00:00:00.000Z');
  if (isNaN(d.getTime())) throw new AppError(400, `Date invalide : ${str}`);
  return d;
}

// ─── WEEKLY PLANNING ────────────────────────────────────────────────────────

async function getPlanningsByHotel(hotelId) {
  const hotel = await Hotel.findById(hotelId);
  if (!hotel) throw new AppError(404, 'Hôtel introuvable.');

  const plannings = await WeeklyPlanning.find({ hotelId }).sort({ weekStartDate: -1 });

  // Ajouter le nombre de jours pour chaque planning
  const result = await Promise.all(
    plannings.map(async (p) => {
      const count = await DailyPlan.countDocuments({ weeklyPlanningId: p._id });
      return { ...p.toObject(), nombreDeJours: count };
    })
  );
  return result;
}

async function getPlanningById(id) {
  const planning = await WeeklyPlanning.findById(id).populate(
    'hotelId',
    'name roomsT1 roomsT2 roomsT3 roomsT4 roomsT5 dureeDepartT1 dureeDepartT2 dureeDepartT3 dureeDepartT4 dureeDepartT5 dureeChangementDrapT1 dureeChangementDrapT2 dureeChangementDrapT3 dureeChangementDrapT4 dureeChangementDrapT5 dureeRecoucheT1 dureeRecoucheT2 dureeRecoucheT3 dureeRecoucheT4 dureeRecoucheT5'
  );
  if (!planning) throw new AppError(404, 'Planning introuvable.');

  const dailyPlans = await DailyPlan.find({ weeklyPlanningId: id }).sort({ date: 1 });

  const dailyPlansWithValets = await Promise.all(
    dailyPlans.map(async (dp) => {
      const schedules = await ValetSchedule.find({ dailyPlanId: dp._id }).populate(
        'valetId',
        'firstName lastName'
      );
      return { ...dp.toObject(), valets: schedules };
    })
  );

  return { ...planning.toObject(), dailyPlans: dailyPlansWithValets };
}

async function createPlanning(hotelId, data) {
  const hotel = await Hotel.findById(hotelId);
  if (!hotel) throw new AppError(404, 'Hôtel introuvable.');

  const weekStart = parseDate(data.weekStartDate);
  if (weekStart.getUTCDay() !== 1) {
    throw new AppError(400, 'La date de début de semaine doit être un lundi.');
  }

  const planning = await WeeklyPlanning.create({
    hotelId,
    weekStartDate: weekStart,
    gouvernantNom: data.gouvernantNom || '',
  });

  // Auto-créer les 7 jours (Lun → Dim) + schedules pour tous les valets de l'hôtel
  const valets = await Valet.find({ hotelId });
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setUTCDate(d.getUTCDate() + i);
    const dp = await DailyPlan.create({ weeklyPlanningId: planning._id, date: d });
    if (valets.length > 0) {
      await ValetSchedule.insertMany(
        valets.map((v) => ({
          dailyPlanId: dp._id,
          valetId: v._id,
          workHours: v.workHours || 5,
          status: 'P',
        }))
      );
    }
  }

  return planning;
}

async function deletePlanning(id) {
  const planning = await WeeklyPlanning.findById(id);
  if (!planning) throw new AppError(404, 'Planning introuvable.');

  // Supprimer les daily plans et leurs schedules en cascade
  const dailyPlans = await DailyPlan.find({ weeklyPlanningId: id });
  await Promise.all(
    dailyPlans.map((dp) => ValetSchedule.deleteMany({ dailyPlanId: dp._id }))
  );
  await DailyPlan.deleteMany({ weeklyPlanningId: id });
  await WeeklyPlanning.findByIdAndDelete(id);
}

// ─── DAILY PLAN ─────────────────────────────────────────────────────────────

async function getDailyPlanById(id) {
  const dp = await DailyPlan.findById(id).populate('weeklyPlanningId', 'hotelId weekStartDate');
  if (!dp) throw new AppError(404, 'Plan journalier introuvable.');

  const schedules = await ValetSchedule.find({ dailyPlanId: id }).populate(
    'valetId',
    'firstName lastName'
  );
  return { ...dp.toObject(), valets: schedules };
}

async function upsertDailyPlan(planningId, dateStr, data) {
  const planning = await WeeklyPlanning.findById(planningId);
  if (!planning) throw new AppError(404, 'Planning introuvable.');

  const date = parseDate(dateStr);

  return DailyPlan.findOneAndUpdate(
    { weeklyPlanningId: planningId, date },
    { $set: data },
    { new: true, upsert: true, runValidators: true }
  );
}

async function deleteDailyPlan(id) {
  const dp = await DailyPlan.findById(id);
  if (!dp) throw new AppError(404, 'Plan journalier introuvable.');
  await ValetSchedule.deleteMany({ dailyPlanId: id });
  await DailyPlan.findByIdAndDelete(id);
}

// ─── VALET SCHEDULE ─────────────────────────────────────────────────────────

async function addValetToDay(dailyPlanId, data) {
  const dp = await DailyPlan.findById(dailyPlanId).populate('weeklyPlanningId');
  if (!dp) throw new AppError(404, 'Plan journalier introuvable.');

  const valet = await Valet.findById(data.valetId);
  if (!valet) throw new AppError(404, 'Valet introuvable.');

  const hotelId = dp.weeklyPlanningId.hotelId.toString();
  if (valet.hotelId.toString() !== hotelId) {
    throw new AppError(400, "Ce valet n'appartient pas à cet hôtel.");
  }

  const schedule = await ValetSchedule.create({
    dailyPlanId,
    valetId: data.valetId,
    workHours: data.workHours,
    status: data.status ?? 'P',
  });

  return schedule.populate('valetId', 'firstName lastName');
}

async function updateValetSchedule(id, data) {
  const schedule = await ValetSchedule.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).populate('valetId', 'firstName lastName');
  if (!schedule) throw new AppError(404, 'Planning valet introuvable.');
  return schedule;
}

async function removeValetFromDay(id) {
  const schedule = await ValetSchedule.findByIdAndDelete(id);
  if (!schedule) throw new AppError(404, 'Planning valet introuvable.');
}

// ─── ANALYSE DES EFFECTIFS ───────────────────────────────────────────────────

async function analyzeDailyStaffing(dailyPlanId) {
  const dp = await DailyPlan.findById(dailyPlanId).populate({
    path: 'weeklyPlanningId',
    populate: {
      path: 'hotelId',
      select: 'name dureeDepartT1 dureeDepartT2 dureeDepartT3 dureeDepartT4 dureeDepartT5 dureeChangementDrapT1 dureeChangementDrapT2 dureeChangementDrapT3 dureeChangementDrapT4 dureeChangementDrapT5 dureeRecoucheT1 dureeRecoucheT2 dureeRecoucheT3 dureeRecoucheT4 dureeRecoucheT5',
    },
  });
  if (!dp) throw new AppError(404, 'Plan journalier introuvable.');

  const schedules = await ValetSchedule.find({ dailyPlanId });
  const hotel = dp.weeklyPlanningId.hotelId;

  const minutesNeeded = computeMinutesNeeded(
    {
      departsT1: dp.departsT1,
      departsT2: dp.departsT2,
      departsT3: dp.departsT3,
      departsT4: dp.departsT4,
      departsT5: dp.departsT5,
      changementDrapT1: dp.changementDrapT1,
      changementDrapT2: dp.changementDrapT2,
      changementDrapT3: dp.changementDrapT3,
      changementDrapT4: dp.changementDrapT4,
      changementDrapT5: dp.changementDrapT5,
      recouchesT1: dp.recouchesT1,
      recouchesT2: dp.recouchesT2,
      recouchesT3: dp.recouchesT3,
      recouchesT4: dp.recouchesT4,
      recouchesT5: dp.recouchesT5,
    },
    hotel
  );

  const minutesAvailable = computeMinutesAvailable(schedules);
  const difference = minutesAvailable - minutesNeeded;
  const nbValetsPresents = schedules.filter((s) => s.status === 'P').length;

  let recommendation;
  let valetsSupplémentaires = 0;

  if (difference >= 0) {
    const h = Math.floor(difference / 60);
    const m = difference % 60;
    recommendation = `Capacité suffisante. Surplus : ${h}h${m > 0 ? m + 'min' : ''}.`;
  } else {
    const deficit = Math.abs(difference);
    valetsSupplémentaires = Math.ceil(deficit / 300); // base 5h/valet
    recommendation = `Capacité insuffisante. Déficit : ${Math.floor(deficit / 60)}h${deficit % 60 > 0 ? (deficit % 60) + 'min' : ''}. Environ ${valetsSupplémentaires} valet(s) supplémentaire(s) conseillé(s).`;
  }

  return {
    hotel,
    date: dp.date,
    chambres: {
      departsT1: dp.departsT1,
      departsT2: dp.departsT2,
      departsT3: dp.departsT3,
      departsT4: dp.departsT4,
      departsT5: dp.departsT5,
      changementDrapT1: dp.changementDrapT1,
      changementDrapT2: dp.changementDrapT2,
      changementDrapT3: dp.changementDrapT3,
      changementDrapT4: dp.changementDrapT4,
      changementDrapT5: dp.changementDrapT5,
      recouchesT1: dp.recouchesT1,
      recouchesT2: dp.recouchesT2,
      recouchesT3: dp.recouchesT3,
      recouchesT4: dp.recouchesT4,
      recouchesT5: dp.recouchesT5,
    },
    minutesNécessaires: minutesNeeded,
    minutesDisponibles: minutesAvailable,
    nbValetsPresents,
    surplus: difference,
    valetsSupplémentairesNécessaires: valetsSupplémentaires,
    recommendation,
  };
}

async function updateGouvernant(planningId, data) {
  const planning = await WeeklyPlanning.findByIdAndUpdate(
    planningId,
    { $set: data },
    { new: true, runValidators: true }
  );
  if (!planning) throw new AppError(404, 'Planning introuvable.');
  return planning;
}

async function analyzeWeeklyStaffing(planningId) {
  const planning = await WeeklyPlanning.findById(planningId).populate('hotelId', 'name');
  if (!planning) throw new AppError(404, 'Planning introuvable.');

  const dailyPlans = await DailyPlan.find({ weeklyPlanningId: planningId }).sort({ date: 1 });
  const analyseJournaliere = await Promise.all(
    dailyPlans.map((dp) => analyzeDailyStaffing(dp._id))
  );

  return {
    planning: { id: planning._id, weekStartDate: planning.weekStartDate },
    hotel: planning.hotelId,
    analyseJournaliere,
  };
}

module.exports = {
  getPlanningsByHotel,
  getPlanningById,
  createPlanning,
  deletePlanning,
  updateGouvernant,
  getDailyPlanById,
  upsertDailyPlan,
  deleteDailyPlan,
  addValetToDay,
  updateValetSchedule,
  removeValetFromDay,
  analyzeDailyStaffing,
  analyzeWeeklyStaffing,
};
