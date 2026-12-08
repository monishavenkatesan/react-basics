import { useState, useEffect } from "react";

export default function App() {
  // Array of Objects
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Monisha",
      pass: true,
    },
    {
      id: 2,
      name: "Priya",
      pass: false,
    },
  ]);

  // useEffect
  useEffect(() => {
    console.log("Student list changed");

    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  function addStudent() {
    const newStudent = {
      id: Date.now(),
      name: "Rahul",
      pass: true,
    };

    // Spread Operator
    setStudents([...students, newStudent]);
  }

  // filter()
  const passedStudents = students.filter((student) => student.pass);

  return (
    <div>
      <button onClick={addStudent}>Add Student</button>

      {/* map() */}
      {passedStudents.map((student) => (
        <h3 key={student.id}>{student.name}</h3>
      ))}
    </div>
  );
}
