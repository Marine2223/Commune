
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import articleRoutes from './routes/articleRoutes.js';

const app = express();
app.use(cors());

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connecté à MongoDB');
    app.listen(process.env.PORT, () => {
      console.log('Serveur backend en écoute sur le port ' + process.env.PORT);
    });
  })
  .catch(err => console.error(err));
