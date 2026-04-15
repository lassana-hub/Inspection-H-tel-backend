const { Schema, model } = require("mongoose");

const weeklyPlanningSchema = new Schema(
  {
    hotelId: { type: Schema.Types.ObjectId, ref: "Hotel", required: true },
    // Date du lundi de début de semaine
    weekStartDate: { type: Date, required: true },
    // Statut gouvernant par jour (index 0=Lun, 1=Mar, ..., 6=Dim)
    gouvernantNom: { type: String, default: "" },
    gouvernantStatuts: {
      type: [String],
      default: ["P", "P", "P", "P", "P", "R", "R"],
    },
  },
  { timestamps: true },
);

// Un seul planning par hôtel par semaine
weeklyPlanningSchema.index({ hotelId: 1, weekStartDate: 1 }, { unique: true });

module.exports = model("WeeklyPlanning", weeklyPlanningSchema);
