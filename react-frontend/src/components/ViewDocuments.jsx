import React, { useEffect, useState } from "react";

function ViewLeaves() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/documents/all")
      .then((res) => res.json())
      .then((data) => setDocuments(data))
      .catch((err) => console.error("Error loading documents:", err));
  }, []);

  const styles = {
    container: {
      padding: "30px",
      maxWidth: "800px",
      margin: "auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    card: {
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "20px",
      marginBottom: "20px",
      background: "#fdfdfd",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    },
    docLink: {
      textDecoration: "none",
      color: "#007bff",
      marginRight: "15px",
      transition: "0.2s",
    },
    docLinkHover: {
      textDecoration: "underline",
    },
    heading: {
      textAlign: "center",
      marginBottom: "30px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📁 Uploaded Documents</h2>
      {documents.map((doc, idx) => (
        <div key={idx} style={styles.card}>
          <p><strong>Document ID:</strong> {doc.id}</p>
          {["aadhar", "pan", "passport", "bank", "degree"].map((key) =>
            doc[key] ? (
              <a
                key={key}
                href={`http://localhost:8080${doc[key]}`}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.docLink}
              >
                View {key.toUpperCase()}
              </a>
            ) : null
          )}
        </div>
      ))}
    </div>
  );
}

export default ViewLeaves;
