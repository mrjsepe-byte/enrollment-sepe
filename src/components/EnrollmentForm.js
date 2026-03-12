import React, { useState } from "react";

function EnrollmentForm({ addStudent }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stops page refresh

    const newStudent = {
      name: name,
      email: email,
      course: course
    };

    addStudent(newStudent);

    // clear inputs
    setName("");
    setEmail("");
    setCourse("");
  };

  return (
    <div>
      <h3>Enroll a Student</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <br /><br />

        <button type="submit">Enroll</button>
      </form>
    </div>
  );
}

export default EnrollmentForm;
