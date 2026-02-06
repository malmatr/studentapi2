import { useEffect, useState } from "react";
import { Student } from "./api/studentAPI";

interface StudentFormProps {
  student: Student | null;
  onSubmit: () => void;
}

type StudentInput = Omit<Student, "id">;

const emptyForm: StudentInput = {
  firstName: "",
  lastName: "",
  email: "",
  age: 0,
  currentCollege: "",
};

const StudentForm = ({ student, onSubmit }: StudentFormProps) => {
  const [formState, setFormState] = useState<StudentInput>(emptyForm);

  useEffect(() => {
    if (student) {
      const { id, ...rest } = student;
      setFormState(rest);
    } else {
      setFormState(emptyForm);
    }
  }, [student]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormState((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) : value,
    }));
  };

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <div>
      <h2>Student Form</h2>

      <input
        name="firstName"
        value={formState.firstName}
        onChange={handleChange}
      />
      <input
        name="lastName"
        value={formState.lastName}
        onChange={handleChange}
      />
      <input name="email" value={formState.email} onChange={handleChange} />
      <input
        name="age"
        type="number"
        value={formState.age}
        onChange={handleChange}
      />
      <input
        name="currentCollege"
        value={formState.currentCollege}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Save</button>
    </div>
  );
};

export default StudentForm;
