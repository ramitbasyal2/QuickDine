import "dotenv/config";
import express, { NextFunction, Request, Response } from 'express';
import cors from "cors";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import restaurantRouter from "./routes/restaurantRoutes.js";

const app = express();

// connect to db
await connectDB();

// Middleware
app.use(cors())
app.use(express.json());

const port = process.env.PORT || 4000;

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});

//routes
app.use('/api/auth', authRouter)
app.use('/api/restaurants', restaurantRouter)

// Global Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction)=>{
      console.error("Unhandle Error:", err);
      res.status(500).json({
         message: err.message || "INternal server Error",
         stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
      })
})

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});