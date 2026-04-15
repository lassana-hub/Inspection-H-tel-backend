const { Schema, model } = require('mongoose');

const hotelSchema = new Schema(
  {
    name:    { type: String, required: true, trim: true },
    address: { type: String, trim: true },

    // Nombre de chambres par type
    roomsT1: { type: Number, default: 0, min: 0 },
    roomsT2: { type: Number, default: 0, min: 0 },
    roomsT3: { type: Number, default: 0, min: 0 },
    roomsT4: { type: Number, default: 0, min: 0 },
    roomsT5: { type: Number, default: 0, min: 0 },

    // Durées de nettoyage en minutes (valeurs par défaut du cahier des charges)
    dureeDepartT1:         { type: Number, default: 35, min: 1 },
    dureeDepartT2:         { type: Number, default: 45, min: 1 },
    dureeDepartT3:         { type: Number, default: 55, min: 1 },
    dureeDepartT4:         { type: Number, default: 65, min: 1 },
    dureeDepartT5:         { type: Number, default: 75, min: 1 },
    dureeChangementDrapT1: { type: Number, default: 25, min: 1 },
    dureeChangementDrapT2: { type: Number, default: 30, min: 1 },
    dureeChangementDrapT3: { type: Number, default: 35, min: 1 },
    dureeChangementDrapT4: { type: Number, default: 45, min: 1 },
    dureeChangementDrapT5: { type: Number, default: 55, min: 1 },
    dureeRecoucheT1:       { type: Number, default: 15, min: 1 },
    dureeRecoucheT2:       { type: Number, default: 20, min: 1 },
    dureeRecoucheT3:       { type: Number, default: 25, min: 1 },
    dureeRecoucheT4:       { type: Number, default: 30, min: 1 },
    dureeRecoucheT5:       { type: Number, default: 35, min: 1 },
  },
  { timestamps: true }
);

hotelSchema.virtual('totalRooms').get(function () {
  return this.roomsT1 + this.roomsT2 + this.roomsT3 + this.roomsT4 + this.roomsT5;
});

hotelSchema.set('toJSON', { virtuals: true });
hotelSchema.set('toObject', { virtuals: true });

module.exports = model('Hotel', hotelSchema);
