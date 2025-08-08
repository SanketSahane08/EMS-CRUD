import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [greeting, setGreeting] = useState("");
  const [notifications, setNotifications] = useState([
    "New leave request from Nikhil",
    "Sanket completed training",
    "Document expiry alert",
  ]);
  const [theme, setTheme] = useState("light");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) setGreeting("Good Morning");
    else if (hour >= 12 && hour < 17) setGreeting("Good Afternoon");
    else if (hour >= 17 && hour < 21) setGreeting("Good Evening");
    else setGreeting("Good Night");
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
    document.body.className = theme === "light" ? "bg-dark text-white" : "bg-white text-dark";
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      navigate("/sendmessage", { state: { message } });
    } else {
      alert("Please write a message.");
    }
  };

  return (
    <div className="container-fluid min-vh-100 overflow-auto py-3">
      {/* Navbar */}
      <div className="d-flex justify-content-between align-items-center p-3 bg-light shadow rounded mb-4 w-100">
        <h4 className="m-0">{greeting}, Admin!</h4>
        <div className="d-flex gap-3 align-items-center">
          <a href="/profile" className="text-decoration-none text-dark">
            <i className="fas fa-user-circle fa-lg"></i>
          </a>
          <div className="dropdown">
            <i
              className="fas fa-bell fa-lg dropdown-toggle"
              data-bs-toggle="dropdown"
              style={{ cursor: "pointer" }}
            ></i>
            <ul className="dropdown-menu dropdown-menu-end">
              {notifications.map((note, idx) => (
                <li key={idx}>
                  <span className="dropdown-item">{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <i
            className={`fas ${theme === "light" ? "fa-moon" : "fa-sun"} fa-lg`}
            onClick={toggleTheme}
            style={{ cursor: "pointer" }}
          ></i>
          <a href="/settings" className="text-decoration-none text-dark">
            <i className="fas fa-cog fa-lg"></i>
          </a>
        </div>
      </div>

      {/* Grid Dashboard */}
      <div className="row g-3">
        {/* Cards */}
        {[
          { icon: "fa-paper-plane", title: "Leave", bg: "primary" },
          { icon: "fa-graduation-cap", title: "Training", bg: "success" },
          { icon: "fa-users", title: "New Employees", bg: "info" },
          { icon: "fa-calendar-check", title: "Attendance", bg: "warning" },
           
          { icon: "fa-money-bill", title: "Payroll", bg: "danger" },
          { icon: "fa-exclamation-triangle", title: "Alerts", bg: "dark" },
        ].map((card, idx) => (
          <div className="col-md-4 col-sm-6" key={idx}>
            <Link
              to={`/${card.title.toLowerCase().replace(/\s+/g, "-")}`}
              style={{ textDecoration: "none" }}
            >
              <div className={`card text-white bg-${card.bg} h-100 shadow`}>
                <div className="card-body d-flex flex-column justify-content-center align-items-center">
                  <i className={`fas ${card.icon} fa-2x mb-2`}></i>
                  <h6 className="card-title text-white">{card.title}</h6>
                </div>
              </div>
            </Link>
          </div>
        ))}

        {/* Quick Actions */}
        <div className="col-md-4 col-sm-12">
          <div className="card shadow h-100">
            <div className="card-body">
              <h5 className="mb-3">
                <i className="fas fa-bolt text-warning me-2"></i>Quick Actions
              </h5>

              {/* Manage Users */}
              <div className="dropdown mb-3">
                <button
                  className="btn btn-outline-primary w-100 dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="fas fa-user-cog me-2"></i>Manage Users
                </button>
                <ul className="dropdown-menu">
                  <li><a href="/roles/admin" className="dropdown-item">Admin</a></li>
                  <li><a href="/roles/manager" className="dropdown-item">Manager</a></li>
                  <li><a href="/roles/employee" className="dropdown-item">Employee</a></li>
                </ul>
              </div>

              {/* Manage Employees */}
              <div className="dropdown mb-3">
                <button
                  className="btn btn-outline-primary w-100 dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="fas fa-id-card me-2"></i>Manage Employees
                </button>
                <ul className="dropdown-menu">
                  <li><a href="/add-employee" className="dropdown-item">Add Employee</a></li>
                  <li><a href="/view-employees" className="dropdown-item">View Employee</a></li>
                </ul>
              </div>

              {/* Manage Departments */}
              <div className="dropdown">
                <button
                  className="btn btn-outline-secondary w-100 dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="fas fa-sitemap me-2"></i>Manage Departments
                </button>
                <ul className="dropdown-menu">
                  <li><a href="/devpdept" className="dropdown-item">Developer Dept</a></li>
                  <li><a href="/qadept" className="dropdown-item">QA Department</a></li>
                  <li><a href="/empdept" className="dropdown-item">Employee Dept</a></li>
                  <li><a href="/traineedept" className="dropdown-item">Trainee Dept</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>



    {/* Cards */}
        {[
          { icon: "fa-paper-plane", title: "Reports", bg: "primary" },
         
        ].map((card, idx) => (
          <div className="col-md-3 col-sm-2" key={idx}>
            <Link
              to={`/${card.title.toLowerCase().replace(/\s+/g, "-")}`}
              style={{ textDecoration: "none" }}
            >
              <div className={`card text-white bg-${card.bg} h-50 shadow`}>
                <div className="card-body d-flex flex-column justify-content-center align-items-center">
                  <i className={`fas ${card.icon} fa-2x mb-2`}></i>
                  <h6 className="card-title text-white">{card.title}</h6>
                </div>
              </div>
            </Link>
          </div>
        ))}












        {/* Message Card */}
        <div className="col-md-4 col-sm-12">
          <div className="card shadow h-100">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title mb-3">
                <i className="fas fa-envelope me-2"></i>Write Message
              </h5>
              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Enter your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button className="btn btn-primary mt-auto" onClick={handleSendMessage}>
                <i className="fas fa-paper-plane me-2"></i>Send Message
              </button>
            </div>
          </div>
         
       



        </div>
      </div>
    </div>
  );
}

