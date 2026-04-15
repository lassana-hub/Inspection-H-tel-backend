/**
 * Calcule le total de minutes nécessaires pour un jour,
 * en utilisant les durées propres à l'hôtel.
 */
function computeMinutesNeeded(counts, durees) {
  return (
    (counts.departsT1 || 0)        * (durees.dureeDepartT1         || 35) +
    (counts.departsT2 || 0)        * (durees.dureeDepartT2         || 45) +
    (counts.departsT3 || 0)        * (durees.dureeDepartT3         || 55) +
    (counts.departsT4 || 0)        * (durees.dureeDepartT4         || 65) +
    (counts.departsT5 || 0)        * (durees.dureeDepartT5         || 75) +
    (counts.changementDrapT1 || 0) * (durees.dureeChangementDrapT1 || 25) +
    (counts.changementDrapT2 || 0) * (durees.dureeChangementDrapT2 || 30) +
    (counts.changementDrapT3 || 0) * (durees.dureeChangementDrapT3 || 35) +
    (counts.changementDrapT4 || 0) * (durees.dureeChangementDrapT4 || 45) +
    (counts.changementDrapT5 || 0) * (durees.dureeChangementDrapT5 || 55) +
    (counts.recouchesT1 || 0)      * (durees.dureeRecoucheT1       || 15) +
    (counts.recouchesT2 || 0)      * (durees.dureeRecoucheT2       || 20) +
    (counts.recouchesT3 || 0)      * (durees.dureeRecoucheT3       || 25) +
    (counts.recouchesT4 || 0)      * (durees.dureeRecoucheT4       || 30) +
    (counts.recouchesT5 || 0)      * (durees.dureeRecoucheT5       || 35)
  );
}

/**
 * Calcule le total de minutes disponibles (valets présents × heures × 60)
 */
function computeMinutesAvailable(schedules) {
  return schedules
    .filter((s) => s.status === 'P')
    .reduce((sum, s) => sum + s.workHours * 60, 0);
}

module.exports = { computeMinutesNeeded, computeMinutesAvailable };
