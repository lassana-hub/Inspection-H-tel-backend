const { Schema, model } = require('mongoose');

const dailyPlanSchema = new Schema(
  {
    weeklyPlanningId: { type: Schema.Types.ObjectId, ref: 'WeeklyPlanning', required: true },
    date: { type: Date, required: true },
    departsT1: { type: Number, default: 0, min: 0 },
    departsT2: { type: Number, default: 0, min: 0 },
    departsT3: { type: Number, default: 0, min: 0 },
    departsT4: { type: Number, default: 0, min: 0 },
    departsT5: { type: Number, default: 0, min: 0 },
    changementDrapT1: { type: Number, default: 0, min: 0 },
    changementDrapT2: { type: Number, default: 0, min: 0 },
    changementDrapT3: { type: Number, default: 0, min: 0 },
    changementDrapT4: { type: Number, default: 0, min: 0 },
    changementDrapT5: { type: Number, default: 0, min: 0 },
    recouchesT1: { type: Number, default: 0, min: 0 },
    recouchesT2: { type: Number, default: 0, min: 0 },
    recouchesT3: { type: Number, default: 0, min: 0 },
    recouchesT4: { type: Number, default: 0, min: 0 },
    recouchesT5: { type: Number, default: 0, min: 0 },
    arrivees: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

// Une seule entrée par jour par planning
dailyPlanSchema.index({ weeklyPlanningId: 1, date: 1 }, { unique: true });

module.exports = model('DailyPlan', dailyPlanSchema);
