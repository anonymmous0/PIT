const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connecté :', process.env.MONGO_URI);
  } catch (err) {
    console.error('Erreur connexion MongoDB :', err.message);
    throw err;
  }
};

module.exports = connectDB;
