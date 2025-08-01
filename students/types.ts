export interface Student {
  name: string;
  year: number;
  major: string;
}

export interface StudentsResponse {
  students: Student[];
  count: number;
} 