import React, { Component } from "react";
import MyRecipeDetailsModal from "./MyRecipeDetailsModal";
import "./css/MyRecipe.css"

class MyRecipe extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showDetails: false,
    };
  }

  openDetails = () => {
    this.setState({ showDetails: true });
  };

  closeDetails = () => {
    this.setState({ showDetails: false });
  };

  delete = (e) => {
    e.preventDefault();
    this.props.onDelete(this.props.index);
  };

  render() {
    const { recipeName } = this.props.myRecipe;
    const { showDetails } = this.state;

    return (
      <li className="myRecipeCard">
        <h2 className="myRecipeName">{recipeName}</h2>
        <div className="controlsBox">
        <button className="openFull" onClick={this.openDetails}>Open Full</button>
        <button className="delete" onClick={this.delete}>Delete</button>
        </div>

        {showDetails && (
          <MyRecipeDetailsModal
            recipe={this.props.myRecipe}
            onClose={this.closeDetails}
          />
        )}
      </li>
    );
  }
}

export default MyRecipe;
