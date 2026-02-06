"use client";

import { useEffect, useState } from "react";
import StudentForm from "./StudentForm";
import { Student, fetchStudents, deleteStudent } from "./api/studentAPI";

const StudentPage = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const loadStudents = async () => {
    const data = await fetchStudents();
    setStudents(data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleDelete = async (id: string) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div>
      <h1>Students</h1>

      <StudentForm
        student={selectedStudent}
        onSubmit={() => {
          setSelectedStudent(null);
          loadStudents();
        }}
      />

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>First</th>
            <th>Last</th>
            <th>Email</th>
            <th>Age</th>
            <th>College</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.firstName}</td>
              <td>{student.lastName}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>{student.currentCollege}</td>
              <td>
                <button onClick={() => setSelectedStudent(student)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentPage;
