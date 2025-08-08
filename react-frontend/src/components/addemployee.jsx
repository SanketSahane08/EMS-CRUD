import React, { Component } from 'react';
import EmployeeService from '../services/EmployeeService';

class EmployeeForm extends Component {
    constructor(props) {
        super(props);

        this.state = {
            id: this.props.match.params.id,
            firstName: '',
            lastName: '',
            emailId: '',
            phone: '',
            dob: '',
            gender: '',
            address: '',
            doj: '',
        };

        // Bind all handlers
        this.handleInputChange = this.handleInputChange.bind(this);
        this.saveOrUpdateEmployee = this.saveOrUpdateEmployee.bind(this);
    }

    componentDidMount() {
        if (this.state.id === '_add') return;
        EmployeeService.getEmployeeById(this.state.id).then((res) => {
            const emp = res.data;
            this.setState({
                firstName: emp.firstName,
                lastName: emp.lastName,
                emailId: emp.emailId,
                phone: emp.phone,
                dob: emp.dob,
                gender: emp.gender,
                address: emp.address,
                doj: emp.doj
            });
        });
    }

    handleInputChange(event) {
        const { name, value } = event.target;
        this.setState({ [name]: value });
    }

    saveOrUpdateEmployee(e) {
        e.preventDefault();
        const employee = { ...this.state };
        delete employee.id;

        if (this.state.id === '_add') {
            EmployeeService.createEmployee(employee).then(() => {
                this.props.history.push('/employees');
            });
        } else {
            EmployeeService.updateEmployee(employee, this.state.id).then(() => {
                this.props.history.push('/employees');
            });
        }
    }

    cancel = () => {
        this.props.history.push('/employees');
    };

    getTitle() {
        return <h3 className="text-center">{this.state.id === '_add' ? "Add Employee" : "Update Employee"}</h3>;
    }

    render() {
        return (
            <div className="animated-container">
                <style>{/* your internal styles can go here */}</style>
                <div className="container">
                    <div className="row">
                        <div className="card col-md-8 offset-md-2">
                            {this.getTitle()}
                            <div className="card-body">
                                <form>
                                    {[
                                        { label: "First Name", name: "firstName" },
                                        { label: "Last Name", name: "lastName" },
                                        { label: "Email Id", name: "emailId" },
                                        { label: "Phone", name: "phone" },
                                        { label: "Date of Birth", name: "dob", type: "date" },
                                        { label: "Gender", name: "gender" },
                                        { label: "Address", name: "address" },
                                        { label: "Date of Joining", name: "doj", type: "date" }
                                    ].map(({ label, name, type = "text" }) => (
                                        <div className="form-group" key={name}>
                                            <label>{label}:</label>
                                            <input
                                                type={type}
                                                name={name}
                                                className="form-control"
                                                value={this.state[name]}
                                                onChange={this.handleInputChange}
                                                placeholder={label}
                                            />
                                        </div>
                                    ))}

                                    <button className="btn btn-success" onClick={this.saveOrUpdateEmployee}>
                                        Save
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={this.cancel}
                                        style={{ marginLeft: "10px" }}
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

export default EmployeeForm;
