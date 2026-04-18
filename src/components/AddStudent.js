import axios from "axios";
import { useState } from "react";

function AddStudent() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");

    const submit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:8080/students", {
            name: name,
            email: email,
            course: course
        }).then(() => {
            alert("Student Added Successfully!");
            setName("");
            setEmail("");
            setCourse("");
        }).catch(err => console.error("Error adding student:", err));
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Add Student</h2>
            <form onSubmit={submit}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
                />
                <br />
                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
                />
                <br />
                <input
                    placeholder="Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
                />
                <br />
                <button type="submit" style={{ padding: "5px 15px", cursor: "pointer" }}>
                    Add Student
                </button>
            </form>
        </div>
    );
}

export default AddStudent;