import React, { Component } from "react";
import StudentProfile from "./StudentProfile";
import StudentProfileFunc from "./StudentProfileFunc";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      showClass: true,
      showFunc: false
    };
  }

  render() {
    return (
      <div className="App">
        <h1>React Lifecycle Demonstration</h1>

        <button onClick={() => this.setState({ showClass: !this.state.showClass })}>
          {this.state.showClass ? "Hide" : "Show"} Class Component
        </button>

        <button
          onClick={() => this.setState({ showFunc: !this.state.showFunc })}
          style={{ marginLeft: "10px" }}
        >
          {this.state.showFunc ? "Hide" : "Show"} Functional Component
        </button>

        <br /><br />

        {this.state.showClass && <StudentProfile />}
        {this.state.showFunc && <StudentProfileFunc />}
      </div>
    );
  }
}

export default App;
