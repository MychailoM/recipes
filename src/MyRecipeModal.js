import React, { Component } from "react";
import "./css/MyRecipesModal.css"

class MyRecipeModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      mealsName: "",
      mealsIngredients: "",
      mealsInstruction: "",
    };
  }

  onSubmit = (e) => {
    e.preventDefault();

    const newRecipe = {
      recipeName: this.state.mealsName,
      recipeIngredients: this.state.mealsIngredients.split("\n"),
      recipeInstruction: this.state.mealsInstruction,
    };

    this.props.onSave(newRecipe);

    this.setState({
      mealsName: "",
      mealsIngredients: "",
      mealsInstruction: "",
    });
  };

  changeName = (e) => {
    this.setState({ mealsName: e.target.value });
  };

  changeIngredients = (e) => {
    this.setState({ mealsIngredients: e.target.value });
  };

  changeInstruction = (e) => {
    this.setState({ mealsInstruction: e.target.value });
  };

  render() {
    const { mealsName, mealsInstruction, mealsIngredients } = this.state;
    return (
      <div className="recipeModalBackdrop" onClick={this.props.onClose}>
  <div
    className="recipeModalContent"
    onClick={(e) => e.stopPropagation()}
  >
    <h2 className="recipeModalTitle">Add new recipe</h2>
    <form onSubmit={this.onSubmit}>
      <input
        className="recipeModalInputName"
        onChange={this.changeName}
        type="text"
        value={mealsName}
        placeholder="Введіть назву страви"
      />
      <textarea
        className="recipeModalTextareaIngredients"
        onChange={this.changeIngredients}
        value={mealsIngredients}
        rows={4}
        placeholder="Введіть інгредієнти (кожен з нового рядка)"
      />
      <textarea
        className="recipeModalTextareaInstruction"
        onChange={this.changeInstruction}
        value={mealsInstruction}
        rows={4}
        placeholder="Введіть інструкцію приготування"
      />
      <button className="recipeModalButtonSave" type="submit">Save</button>
    </form>
  </div>
</div>
    );
  }
}

export default MyRecipeModal;
