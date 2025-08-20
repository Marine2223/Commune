require('dotenv').config(); // Charge les variables d'environnement depuis .env

module.exports = {
    port: process.env.PORT,
    dbURI: process.env.MONGO_URI,
};
