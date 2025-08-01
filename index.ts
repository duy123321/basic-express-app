// server/index.ts
import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import studentsRouter from "./students/routes.js";

const app = express();
const PORT = 3001;

// CORS configuration for local development
app.use(cors({
  origin: [
    'http://localhost:5173',  // Vite default
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:8080'
  ],
  credentials: true,  // Allow cookies/auth headers
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from TypeScript Express with Bun!");
});

// Use students router
app.use("/students", studentsRouter);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
