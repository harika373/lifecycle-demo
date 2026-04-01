import React, { useEffect, useState } from "react";

function StudentProfileFunc() {
  const [student, setStudent] = useState(null);
  const [count, setCount] = useState(0);

  // 🔹 Mount & Unmount
  useEffect(() => {
    console.log("useEffect: Component Mounted");

    const studentData = {
      name: "Harika",
      roll: "2303A510I7",
      branch: "CSE (AI)",
      email: "harika01@gmail.com",
      phone: "7672094294"
    };

    setStudent(studentData);

    return () => {
      console.log("useEffect Cleanup: Component Unmounted");
    };
  }, []);

  // 🔹 Update
  useEffect(() => {
    if (count > 0) {
      console.log("useEffect: Component Updated");
    }
  }, [count]);

  if (!student) {
    return <h3>Loading...</h3>;
  }

  return (
    <div className="profile">
      <h2>Student Profile (Functional)</h2>
      <p><b>Name:</b> {student.name}</p>
      <p><b>Roll No:</b> {student.roll}</p>
      <p><b>Branch:</b> {student.branch}</p>
      <p><b>Email:</b> {student.email}</p>
      <p><b>Phone:</b> {student.phone}</p>

      <button onClick={() => setCount(count + 1)}>
        Update State ({count})
      </button>
    </div>
  );
}

export default StudentProfileFunc;
