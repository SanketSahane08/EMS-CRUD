import React from "react";
import { useLocation } from "react-router-dom";

function SendMessagePage() {
  const location = useLocation();
  const message = location.state?.message;

  return (
    <div className="container mt-5">
      <h3>Message Sent Successfully!</h3>
      <div className="alert alert-success mt-4">
        <strong>Message:</strong> {message}
      </div>
    </div>
  );
}

export default SendMessagePage;
