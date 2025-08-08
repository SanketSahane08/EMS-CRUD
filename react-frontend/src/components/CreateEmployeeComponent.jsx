import React, { Component } from 'react';
import EmployeeService from '../services/EmployeeService';

class CreateEmployeeComponent extends Component {
    constructor(props) {
        super(props)

        this.state = {
            id: this.props.match.params.id,
            firstName: '',
            lastName: '',
            emailId: ''
        }

        this.changeFirstNameHandler = this.changeFirstNameHandler.bind(this);
        this.changeLastNameHandler = this.changeLastNameHandler.bind(this);
        this.saveOrUpdateEmployee = this.saveOrUpdateEmployee.bind(this);
    }

    componentDidMount() {
        if (this.state.id === '_add') return;
        EmployeeService.getEmployeeById(this.state.id).then((res) => {
            let employee = res.data;
            this.setState({
                firstName: employee.firstName,
                lastName: employee.lastName,
                emailId: employee.emailId
            });
        });
    }

    saveOrUpdateEmployee = (e) => {
        e.preventDefault();
        let employee = {
            firstName: this.state.firstName,
            lastName: this.state.lastName,
            emailId: this.state.emailId
        };

        if (this.state.id === '_add') {
            EmployeeService.createEmployee(employee).then(res => {
                this.props.history.push('/employees');
            });
        } else {
            EmployeeService.updateEmployee(employee, this.state.id).then(res => {
                this.props.history.push('/employees');
            });
        }
    }

    changeFirstNameHandler = (event) => {
        this.setState({ firstName: event.target.value });
    }

    changeLastNameHandler = (event) => {
        this.setState({ lastName: event.target.value });
    }

    changeEmailHandler = (event) => {
        this.setState({ emailId: event.target.value });
    }

    cancel() {
        this.props.history.push('/employees');
    }

    getTitle() {
        if (this.state.id === '_add') {
            return <h3 className="text-center">Add Employee</h3>
        } else {
            return <h3 className="text-center">Update Employee</h3>
        }
    }

    render() {
        return (
            <div className="animated-container">
                <style>
                    {`
                        .animated-container {
                            animation: fadeSlideIn 0.8s ease-in-out;
                            margin-top: 40px;
                        }

                        @keyframes fadeSlideIn {
                            from {
                                opacity: 0;
                                transform: translateY(30px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }

                        .card {
                            padding: 25px;
                            border-radius: 10px;
                            box-shadow: 0 8px 16px rgba(0,0,0,0.1);
                            transition: transform 0.3s ease;
                        }

                        .card:hover {
                            transform: scale(1.01);
                        }

                        h3.text-center {
                            color: #333;
                            font-weight: bold;
                            margin-bottom: 20px;
                            text-shadow: 1px 1px 2px #ccc;
                        }

                        .form-group label {
                            font-weight: 500;
                        }

                        .form-control {
                            border-radius: 8px;
                            padding: 10px;
                            font-size: 1rem;
                            transition: box-shadow 0.3s ease;
                        }

                        .form-control:focus {
                            box-shadow: 0 0 8px rgba(0,123,255,0.5);
                            border-color: #007bff;
                        }

                        .btn {
                            font-weight: bold;
                            padding: 10px 22px;
                            border-radius: 6px;
                            transition: all 0.3s ease;
                            margin-top: 15px;
                        }

                        .btn-success {
                            background-color: #28a745;
                            color: white;
                            border: none;
                            position: relative;
                            overflow: hidden;
                        }

                        .btn-success:hover {
                            background-color: #218838;
                            transform: scale(1.05);
                            box-shadow: 0 0 12px #28a745, 0 0 24px #28a745;
                        }

                        .btn-danger {
                            background-color: #dc3545;
                            color: white;
                            border: none;
                        }

                        .btn-danger:hover {
                            background-color: #c82333;
                            transform: scale(1.05);
                            box-shadow: 0 0 10px #dc3545;
                        }
                    `}
                </style>

                <div className="container">
                    <div className="row">
                        <div className="card col-md-6 offset-md-3 offset-md-3">
                            {this.getTitle()}
                            <div className="card-body">
                                <form>
                                    <div className="form-group">
                                        <label> First Name: </label>
                                        <input
                                            placeholder="First Name"
                                            name="firstName"
                                            className="form-control"
                                            value={this.state.firstName}
                                            onChange={this.changeFirstNameHandler}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label> Last Name: </label>
                                        <input
                                            placeholder="Last Name"
                                            name="lastName"
                                            className="form-control"
                                            value={this.state.lastName}
                                            onChange={this.changeLastNameHandler}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label> Email Id: </label>
                                        <input
                                            placeholder="Email Address"
                                            name="emailId"
                                            className="form-control"
                                            value={this.state.emailId}
                                            onChange={this.changeEmailHandler}
                                        />
                                    </div>

                                    <button className="btn btn-success" onClick={this.saveOrUpdateEmployee}>
                                        Save
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={this.cancel.bind(this)}
                                        style={{ marginLeft: '10px' }}
                                    >
                                        Cancel
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default CreateEmployeeComponent;
