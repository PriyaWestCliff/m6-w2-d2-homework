import React from "react";
import { connect } from "react-redux";

class Counter extends React.Component {
  increment = () => {
    this.props.dispatch({ type: "INCREMENT" });
  };

  decrement = () => {
    this.props.dispatch({ type: "DECREMENT" });
  };

  reset = () => {
    this.props.dispatch({ type: "RESET" });
  };

  render() {
    return (
      <div className="container mt-4">
        <div className="border border-primary" style={{ width: "300px" }}>
          <h2 className="m-0 p-2">Counter</h2>

          <div className="bg-info p-3 d-flex align-items-center gap-2">
            <span className="border border-light text-white px-2 py-1">
              {this.props.count}
            </span>

            <button onClick={this.decrement}>-</button>
            <button onClick={this.increment}>+</button>
            <button onClick={this.reset}>reset</button>
          </div>
        </div>
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    count: state.count,
  };
}

export default connect(mapStateToProps)(Counter);