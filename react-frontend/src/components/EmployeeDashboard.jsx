// src/components/EmployeeDashboard.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaClock,
  FaUmbrellaBeach,
  FaBell,
  FaCog,
  FaUser,
  FaSignOutAlt,
  FaSun,
  FaMoon,
  FaFileAlt,
  FaChartBar,
  FaUpload,
  FaGraduationCap,
  FaExclamationTriangle,
} from "react-icons/fa";

const EmployeeDashboard = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [darkTheme, setDarkTheme] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => setDarkTheme(!darkTheme);

  const currentThemeStyles = {
    backgroundColor: darkTheme ? "#1f2937" : "#f5f7fa",
    color: darkTheme ? "#f9fafb" : "#000",
  };

  const styles = {
    container: {
      fontFamily: "Arial, sans-serif",
      ...currentThemeStyles,
      minHeight: "100vh",
      padding: "20px",
    },
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: darkTheme ? "#374151" : "#fff",
      padding: "10px 20px",
      borderBottom: "1px solid #e5e7eb",
      borderRadius: "10px",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      cursor: "pointer",
      gap: "10px",
    },
    logoImg: {
      width: "90px",
      height: "40px",
      objectFit: "contain",
    },
    logoText: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#2563eb",
    },
    navRight: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
      fontSize: "16px",
      cursor: "pointer",
    },
    iconLink: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },
    time: {
      fontSize: "14px",
      color: darkTheme ? "#cbd5e0" : "#374151",
    },
    profile: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      position: "relative",
    },
    avatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      backgroundColor: "#ddd",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "20px",
    },
    dropdown: {
      position: "absolute",
      top: "60px",
      right: "0px",
      backgroundColor: "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      zIndex: 1,
    },
    dropdownItem: {
      padding: "10px 20px",
      cursor: "pointer",
      borderBottom: "1px solid #e5e7eb",
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    dropdownLastItem: {
      padding: "10px 20px",
      cursor: "pointer",
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    dashboardTitle: {
      fontSize: "24px",
      fontWeight: "bold",
      margin: "20px 0",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
    },
    card: {
      backgroundColor: darkTheme ? "#4b5563" : "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: "10px",
      padding: "20px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      textAlign: "center",
    },
    cardTitle: {
      fontSize: "14px",
      color: "#6b7280",
      marginTop: "10px",
    },
    cardNumber: {
      fontSize: "32px",
      fontWeight: "bold",
      color: "#1d4ed8",
    },
    button: {
      backgroundColor: "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      padding: "10px",
      margin: "5px 0",
      cursor: "pointer",
      width: "100%",
      fontSize: "14px",
      transition: "background-color 0.3s",
    },
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/home")}>
          <img src="/logo.png" alt="Company Logo" style={styles.logoImg} />
          <span style={styles.logoText}>EMS</span>
        </div>

        <div style={styles.navRight}>
          <div style={styles.navLinks}>
            <span style={styles.iconLink} onClick={() => navigate("/")}>
              <FaHome /> Home
            </span>
            <span style={styles.iconLink} onClick={() => navigate("/timesheets")}>
              <FaClock /> Timesheets
            </span>
            <span style={styles.iconLink} onClick={() => navigate("/allleaves")}>
              <FaUmbrellaBeach /> Leave
            </span>
            <span style={styles.iconLink} onClick={() => navigate("/notifications")}>
              <FaBell /> Notifications
            </span>
          </div>

          <span style={styles.time}>{currentTime}</span>

          <span
            onClick={toggleTheme}
            style={{ fontSize: "20px", cursor: "pointer" }}
            title="Toggle theme"
          >
            {darkTheme ? <FaSun /> : <FaMoon />}
          </span>

          <div
            style={styles.profile}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span>Employee</span>
            <div style={styles.avatar}>👤</div>
            {dropdownOpen && (
              <div style={styles.dropdown}>
                <div
                  style={styles.dropdownItem}
                  onClick={() => navigate("/settings")}
                >
                  <FaCog /> Settings
                </div>
                <div
                  style={styles.dropdownItem}
                  onClick={() => navigate("/profile")}
                >
                  <FaUser /> View Profile
                </div>
                <div
                  style={styles.dropdownLastItem}
                  onClick={() => navigate("/")}
                >
                  <FaSignOutAlt /> Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Dashboard title */}
      <h2 style={styles.dashboardTitle}>Employee Dashboard</h2>

      {/* Dashboard grid */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <div style={styles.cardNumber}>0</div>
          <div style={styles.cardTitle}>Remaining leaves</div>
        </div>
        <div style={styles.card}>
          <div style={styles.cardNumber}>1</div>
          <div style={styles.cardTitle}>Upcoming Exit</div>
        </div>
        <div style={styles.card}>
          <div style={styles.cardNumber}>2</div>
          <div style={styles.cardTitle}>Pending Leave Requests</div>
        </div>
        <div style={styles.card}>
          <div style={styles.cardNumber}>3</div>
          <div style={styles.cardTitle}>Expiring Documents</div>
        </div>
        <div style={styles.card}>
          <h3><FaFileAlt /> Leave Requests</h3>
          <p>--- --- ---</p>
        </div>
        <div style={styles.card}>
          <h3><FaChartBar /> Training Status</h3>
          <p>[Graph Placeholder]</p>
        </div>
        <div style={styles.card}>
          <button
            style={styles.button}
            onClick={() => navigate("/leave")}
          >
            ➕ Request Leave
          </button>
          <button
            style={styles.button}
            onClick={() => navigate("/timesheets")}
          >
            📅 View Timesheet
          </button>
          <button
            style={styles.button}
            onClick={() => navigate("/notifications")}
          >
            <FaUpload /> Upload Document
          </button>
          <button
            style={styles.button}
          >
            <FaGraduationCap /> Start Training
          </button>
        </div>
        <div style={styles.card}>
          <h3><FaExclamationTriangle /> Alerts</h3>
          <p>--- --- ---</p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
