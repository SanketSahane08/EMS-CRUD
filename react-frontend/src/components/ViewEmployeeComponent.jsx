import React, { Component } from 'react';
import EmployeeService from '../services/EmployeeService';

class ViewEmployeeComponent extends Component {
    constructor(props) {
        super(props)

        this.state = {
            id: this.props.match.params.id,
            employee: {}
        }
    }

    componentDidMount() {
        EmployeeService.getEmployeeById(this.state.id).then(res => {
            this.setState({ employee: res.data });
        });
    }

    goBack = () => {
        this.props.history.goBack();
    }

    render() {
        return (
            <div className="container">
                <style>
                    {`
                        .container {
                            animation: fadeIn 0.7s ease-in-out;
                            margin-top: 40px;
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

                        .card {
                            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                            padding: 20px;
                            border-radius: 10px;
                            transition: transform 0.3s ease;
                        }

                        .card:hover {
                            transform: scale(1.02);
                        }

                        h3.text-center {
                            color: #333;
                            margin-bottom: 20px;
                            font-weight: bold;
                        }

                        .row {
                            margin-bottom: 15px;
                            font-size: 1.1rem;
                        }

                        label {
                            font-weight: bold;
                            margin-right: 10px;
                        }

                        .btn-back {
                            margin-top: 20px;
                            background-color: #007bff;
                            color: white;
                            border: none;
                            padding: 10px 20px;
                            border-radius: 5px;
                            transition: background-color 0.3s ease, transform 0.2s ease;
                            cursor: pointer;
                        }

                        .btn-back:hover {
                            background-color: #0056b3;
                            transform: scale(1.05);
                        }
                    `}
                </style>

                <div className="card col-md-6 offset-md-3">
                    <h3 className="text-center">View Employee Details</h3>
                    <div className="card-body">
                        <div className="row">
                            <label>Employee First Name:</label>
                            <div>{this.state.employee.firstName}</div>
                        </div>
                        <div className="row">
                            <label>Employee Last Name:</label>
                            <div>{this.state.employee.lastName}</div>
                        </div>
                        <div className="row">
                            <label>Employee Email ID:</label>
                            <div>{this.state.employee.emailId}</div>
                        </div>

                        <div className="text-center">
                            <button className="btn-back" onClick={this.goBack}>← Back</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default ViewEmployeeComponent;
    