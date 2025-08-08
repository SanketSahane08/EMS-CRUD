import React, { useState } from "react";
import axios from "axios";

export default function LeaveForm() {
  const [formData, setFormData] = useState({
    name: "",
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/v1/leaves", formData);
      alert("Leave request submitted successfully!");
      setFormData({ name: "", leaveType: "", startDate: "", endDate: "", reason: "" });
    } catch (error) {
      console.error("Error submitting leave request:", error);
      alert("Error submitting leave request.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Leave Application Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="Employee Name"
          onChange={handleChange}
          required
          style={styles.input}
        />
        <select
          name="leaveType"
          value={formData.leaveType}
          onChange={handleChange}
          required
          style={styles.input}
        >
          <option value="">Select Leave Type</option>
          <option value="Sick Leave">Sick Leave</option>
          <option value="Casual Leave">Casual Leave</option>
          <option value="Annual Leave">Annual Leave</option>
        </select>
        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <textarea
          name="reason"
          value={formData.reason}
          placeholder="Reason for Leave"
          onChange={handleChange}
          required
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>
          Submit Leave
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    background: "#f7f7f7",
    transition: "transform 0.3s ease-in-out",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    height: "80px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background 0.3s ease",
  },
};
