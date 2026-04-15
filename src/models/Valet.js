const { Schema, model } = require('mongoose');

const valetSchema = new Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName:  { type: String, required: true, trim: true },
    phone:     { type: String, trim: true, default: '' },
    workHours: { type: Number, enum: [4, 5, 6], default: 5 },
    hotelId:   { type: Schema.Types.ObjectId, ref: 'Hotel', required: true },
  },
  { timestamps: true }
);

module.exports = model('Valet', valetSchema);
