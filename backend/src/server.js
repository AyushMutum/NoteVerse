import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'

import { connectDB } from './config/db.js';
import notesRoutes from './routes/notesRoute.js';
import ratelimiter from './middleware/rateLimiter.js';


dotenv.config(); // ✅ Make sure .env is loaded

const app = express();

// middle ware
app.use(cors({
  origin: "http://localhost:5173",
}
))
app.use(express.json());
app.use(ratelimiter); // ✅ Correct middleware


const port = process.env.PORT || 5001;



app.use('/api/notes', notesRoutes);


connectDB().then(() => {
  app.listen(port, () => {
    console.log('Server started learning on port:', port);
  });
});
