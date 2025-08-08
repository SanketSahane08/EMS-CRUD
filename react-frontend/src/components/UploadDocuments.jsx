import React, { useState } from "react";

function UploadDocuments() {
  const [documents, setDocuments] = useState({
    aadhar: null,
    pan: null,
    passport: null,
    bank: null,
    degree: null,
  });

  const handleChange = (e) => {
    setDocuments({ ...documents, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.entries(documents).forEach(([key, file]) => {
      if (file) formData.append(key, file);
    });

    const res = await fetch("http://localhost:8080/api/v1/documents/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("Documents uploaded successfully!");
    } else {
      alert("Upload failed.");
    }
  };

  const styles = {
    container: {
      padding: "15px",
      maxWidth: "500px",
      margin: "auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f9f9f9",
      borderRadius: "8px",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
      transition: "all 0.3s ease-in-out",
    },
    heading: {
      textAlign: "center",
      color: "#333",
      marginBottom: "1px",
    },
    label: {
      fontWeight: "600",
      marginBottom: "6px",
      display: "block",
      color: "#333",
    },
    input: {
      padding: "8px",
      borderRadius: "6px",
      border: "1px solid #ccc",
      width: "100%",
      transition: "0.3s",
    },
    inputHover: {
      borderColor: "#007bff",
      boxShadow: "0 0 8px rgba(0, 123, 255, 0.2)",
    },
    button: {
      marginTop: "20px",
      padding: "10px 20px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "0.3s",
      fontWeight: "bold",
    },
    buttonHover: {
      backgroundColor: "#0056b3",
      transform: "scale(1.05)",
    },
    field: {
      marginBottom: "15px",
    },
  };

  const [hoveredInput, setHoveredInput] = useState(null);
  const [isButtonHovered, setButtonHovered] = useState(false);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📄 Upload Documents</h2>
      <form onSubmit={handleSubmit}>
        {["aadhar", "pan", "passport", "bank", "degree"].map((doc) => (
          <div key={doc} style={styles.field}>
            <label htmlFor={doc} style={styles.label}>
              {doc.toUpperCase()}:
            </label>
            <input
              type="file"
              name={doc}
              id={doc}
              onChange={handleChange}
              style={
                hoveredInput === doc
                  ? { ...styles.input, ...styles.inputHover }
                  : styles.input
              }
              onMouseEnter={() => setHoveredInput(doc)}
              onMouseLeave={() => setHoveredInput(null)}
            />
          </div>
        ))}
        <button
          type="submit"
          style={isButtonHovered ? { ...styles.button, ...styles.buttonHover } : styles.button}
          onMouseEnter={() => setButtonHovered(true)}
          onMouseLeave={() => setButtonHovered(false)}
        >
          🚀 Upload
        </button>
      </form>
    </div>
  );
}

export default UploadDocuments;
