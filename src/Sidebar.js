import React, { Component } from "react";
import "./css/Sidebar.css";

class Sidebar extends Component {
  handleClick = (e) => {
    e.preventDefault();
    this.props.onChange();
  };

  render() {
    const { window } = this.props;
    return (
      <aside className="sidebar">
        <div className="sidebarContainer">
          <img className="logo" src="/images/logo.jpg" alt="logo" />
          <h1 className="siteName">Смачно і Просто</h1>

          <div className="togler">
            <button onClick={this.handleClick} className="togler">
              {window ? "Search New Recipe" : "My Recipe"}
            </button>
          </div>
        </div>
      </aside>
    );
  }
}

export default Sidebar;