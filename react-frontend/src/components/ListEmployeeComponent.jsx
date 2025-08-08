import React, { Component } from 'react';
import EmployeeService from '../services/EmployeeService';

class ListEmployeeComponent extends Component {
    constructor(props) {
        super(props);

        this.state = {
            employees: []
        };

        this.addEmployee = this.addEmployee.bind(this);
        this.editEmployee = this.editEmployee.bind(this);
        this.deleteEmployee = this.deleteEmployee.bind(this);
    }

    deleteEmployee(id) {
        EmployeeService.deleteEmployee(id).then(res => {
            this.setState({ employees: this.state.employees.filter(employee => employee.id !== id) });
        });
    }

    viewEmployee(id) {
        this.props.history.push(`/view-employee/${id}`);
    }

    editEmployee(id) {
        this.props.history.push(`/add-employee/${id}`);
    }

    componentDidMount() {
        EmployeeService.getEmployees().then((res) => {
            this.setState({ employees: res.data });
        });
    }

    addEmployee() {
        this.props.history.push('/add-employee/_add');
    }

    render() {
        return (
            <div className="container">
                <style>
                    {`
                        .container {
                            animation: fadeIn 0.8s ease-in-out;
                        }

                        @keyframes fadeIn {
                            from {
                                opacity: 0;
                                transform: translateY(20px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }

                        h2.text-center {
                            color: #333;
                            margin-bottom: 20px;
                            font-weight: bold;
                            text-shadow: 1px 1px 2px #ccc;
                        }

                        .btn-primary, .btn-info, .btn-danger {
                            transition: all 0.3s ease;
                            font-weight: 500;
                        }

                        .btn-primary:hover {
                            background-color: #0056b3;
                            transform: scale(1.05);
                        }

                        .btn-info:hover {
                            background-color: #17a2b8;
                            transform: scale(1.05);
                        }

                        .btn-danger:hover {
                            background-color: #c82333;
                            transform: scale(1.05);
                        }

                        .table th {
                            background-color: #343a40;
                            color: white;
                        }

                        .table tbody tr {
                            transition: background-color 0.3s ease;
                        }

                        .table tbody tr:hover {
                            background-color: #f1f1f1;
                        }

                        .table td, .table th {
                            vertical-align: middle !important;
                        }
                    `}
                </style>

                <h2 className="text-center">Employees List</h2>
                <div className="row mb-3">
                    <button className="btn btn-primary" onClick={this.addEmployee}>Add Employee</button>
                </div>

                <div className="row">
                    <table className="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>Employee First Name</th>
                                <th>Employee Last Name</th>
                                <th>Employee Email Id</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                this.state.employees.map(employee =>
                                    <tr key={employee.id}>
                                        <td>{employee.firstName}</td>
                                        <td>{employee.lastName}</td>
                                        <td>{employee.emailId}</td>
                                        <td>
                                            <button onClick={() => this.editEmployee(employee.id)} className="btn btn-info">Update</button>
                                            <button style={{ marginLeft: "10px" }} onClick={() => this.deleteEmployee(employee.id)} className="btn btn-danger">Delete</button>
                                            <button style={{ marginLeft: "10px" }} onClick={() => this.viewEmployee(employee.id)} className="btn btn-info">View</button>
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }
}

export default ListEmployeeComponent;
