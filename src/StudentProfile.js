import React, { Component } from "react";

class StudentProfile extends Component {

  // 1️⃣ constructor → initialize state
  constructor(props) {
    super(props);
    this.state = {
      student: null,
      loading: true
    };
    console.log("Constructor: State Initialized");
  }

  // 2️⃣ componentDidMount → fetch data from mock API
  componentDidMount() {
    console.log("componentDidMount: Component Mounted");

    // Mock API simulation
    setTimeout(() => {
      const studentData = {
        name: "Harika",
        roll: "23CS405",
        branch: "CSE (AI)",
        email: "harika@gmail.com",
        phone: "9876543210"
      };

      this.setState({
        student: studentData,
        loading: false
      });
    }, 1000);
  }

  // 3️⃣ componentDidUpdate → log updates
  componentDidUpdate(prevProps, prevState) {
    if (prevState.student !== this.state.student) {
      console.log("componentDidUpdate: State Updated");
    }
  }

  // 4️⃣ componentWillUnmount → cleanup
  componentWillUnmount() {
    console.log("componentWillUnmount: Component Unmounted");
  }

  render() {
    if (this.state.loading) {
      return <h3>Loading Student Data...</h3>;
    }

    const { name, roll, branch, email, phone } = this.state.student;

    return (
      <div className="profile">
        <h2>Student Profile</h2>
        <p><b>Name:</b> {name}</p>
        <p><b>Roll No:</b> {roll}</p>
        <p><b>Branch:</b> {branch}</p>
        <p><b>Email:</b> {email}</p>
        <p><b>Phone:</b> {phone}</p>
      </div>
    );
  }
}

export default StudentProfile;
