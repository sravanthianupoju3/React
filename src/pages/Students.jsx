import { Link } from "react-router-dom";

function Students() {
  const students = [
    { id: 1, name: "Sravanthi" },
    { id: 2, name: "Jahnavi" },
    { id: 3, name: "Arjun" }
  ];

  return (
    <div>
      <h1>Students List</h1>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <Link to={`/students/${student.id}`}>
              {student.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;