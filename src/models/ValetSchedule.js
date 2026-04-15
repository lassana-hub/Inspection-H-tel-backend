const { Schema, model } = require('mongoose');

const valetScheduleSchema = new Schema(
  {
    dailyPlanId: { type: Schema.Types.ObjectId, ref: 'DailyPlan', required: true },
    valetId: { type: Schema.Types.ObjectId, ref: 'Valet', required: true },
    workHours: { type: Number, enum: [4, 5, 6], required: true },
    status: { type: String, enum: ['P', 'R', 'AA', 'CP'], default: 'P' },
  },
  { timestamps: true }
);

// Un valet ne peut être planifié qu'une fois par jour
valetScheduleSchema.index({ dailyPlanId: 1, valetId: 1 }, { unique: true });

module.exports = model('ValetSchedule', valetScheduleSchema);
