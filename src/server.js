require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./db/mongoose");

const PORT = process.env.PORT;

async function main() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error("Erreur de démarrage :", err);
  process.exit(1);
});
