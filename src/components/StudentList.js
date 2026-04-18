import axios from "axios";
import { useEffect, useState } from "react";

function StudentList() {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = () => {
        axios.get("http://localhost:8080/students")
            .then(res => {
                setStudents(res.data);
            })
            .catch(err => console.error("Error loading students:", err));
    };

    const deleteStudent = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            axios.delete("http://localhost:8080/students/" + id)
                .then(() => {
                    loadStudents();
                })
                .catch(err => console.error("Error deleting student:", err));
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Student List</h2>
            <table border="1" cellPadding="10" style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((s) => (
                        <tr key={s.id}>
                            <td>{s.id}</td>
                            <td>{s.name}</td>
                            <td>{s.email}</td>
                            <td>{s.course}</td>
                            <td>
                                <button 
                                    onClick={() => deleteStudent(s.id)} 
                                    style={{ backgroundColor: "red", color: "white", cursor: "pointer" }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default StudentList;