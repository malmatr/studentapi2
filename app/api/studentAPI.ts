import axios from "axios";

const API_URL = "http://localhost:3000";

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  currentCollege: string;
}

export async function fetchStudents(): Promise<Student[]> {
  try {
    const response = await axios.get<Student[]>(`${API_URL}/students`);
    return response.data;
  } catch (error) {
    console.error("Error fetching students:", error);
    return [];
  }
}

export async function deleteStudent(id: string): Promise<void> {
  try {
    await axios.delete(`${API_URL}/students/${id}`);
  } catch (error) {
    console.error("Error deleting student:", error);
    throw error;
  }
}

export async function submitStudent(
  studentData: Omit<Student, "id">,
  id?: string
): Promise<void> {
  try {
    if (id) {
      await axios.put(`${API_URL}/students/${id}`, studentData);
    } else {
      await axios.post(`${API_URL}/students`, studentData);
    }
  } catch (error) {
    console.error("Error submitting student:", error);
    throw error;
  }
}
