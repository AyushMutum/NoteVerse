import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
import path from 'path'

import { connectDB } from './config/db.js';
import notesRoutes from './routes/notesRoute.js';
import ratelimiter from './middleware/rateLimiter.js';


dotenv.config(); // ✅ Make sure .env is loaded

const app = express();
const port = process.env.PORT || 5001;
const __dirname = path.resolve()

// middle ware

if(process.env.NODE_ENV !== "production"){
  app.use(cors({
    origin: "http://localhost:5173",
  }
  ))
}




app.use(express.json());
app.use(ratelimiter); // ✅ Correct middleware






app.use('/api/notes', notesRoutes);

if(process.env.NODE_ENV === "producttion"){
  app.use(express.static(path.join(__dirname, "../frontend/dist")))

app.get("*", (req,res) => {
  res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
})
}


connectDB().then(() => {
  app.listen(port, () => {
    console.log('Server started learning on port:', port);
  });
});
