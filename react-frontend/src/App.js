import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import CreateEmployeeComponent from './components/CreateEmployeeComponent';
import ViewEmployeeComponent from './components/ViewEmployeeComponent';
import AdminDashboard from './components/AdminDashboard';
import EmployeeForm from './components/addemployee';
import LeaveForm from './components/LeaveForm';
import UploadDocuments from './components/UploadDocuments';
import ViewDocuments from './components/ViewDocuments';
import EmployeeDashboard from './components/EmployeeDashboard';
import SendMessagePage from './components/SendMessage';


function App() {
  return (
    <div>
      <Router>
        {/* <div className="container"> */}
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/manageemployee" element={<ListEmployeeComponent />} />
            <Route path="/employees" element={<ListEmployeeComponent />} />
            <Route path="/add-employee/:id" element={<CreateEmployeeComponent />} />
            <Route path="/view-employee/:id" element={<ViewEmployeeComponent />} />
            <Route path="/addemployee" element={<EmployeeForm />} />
            <Route path="/leaves" element={<LeaveForm />} />
            <Route path="/uploaddocuments" element={<UploadDocuments />} />
            <Route path="/viewdocuments" element={<ViewDocuments />} />
            <Route path="/employeedashboard" element={<EmployeeDashboard />} />
            <Route path="/sendmessage" element={<SendMessagePage />} />
          </Routes>
        {/* </div> */}
      </Router>
    </div>
  );
}

export default App;
