import express from "express";
import type { Request, Response } from "express";
import { students } from "./data.js";
import type { StudentsResponse, Student } from "./types.js";

interface SearchRequest {
  name: string;
}

const router = express.Router();

// Get all students
router.get("/", (req: Request, res: Response) => {
  const response: StudentsResponse = {
    students: students,
    count: students.length
  };
  
  res.json(response);
});

// Search students by name
router.post("/search", (req: Request<{}, {}, SearchRequest>, res: Response) => {
  const { name } = req.body;
  
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: "Name is required and must be a string" });
  }
  
  const matchingStudents: Student[] = students.filter(student =>
    student.name.toLowerCase().includes(name.toLowerCase())
  );
  
  const response: StudentsResponse = {
    students: matchingStudents,
    count: matchingStudents.length
  };
  
  res.json(response);
});

export default router; 