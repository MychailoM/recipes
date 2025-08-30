import React, { Component } from "react";
import "./css/MyRecipeDetailsModal.css";

class MyRecipeDetailsModal extends Component {
  render() {
    const { recipe, onClose } = this.props;

    if (!recipe) return null;

    return (
      <div className="modalBackdrop" onClick={onClose}>
        <div className="modalContent" onClick={(e) => e.stopPropagation()}>
          <h2 className="modalTitle">{recipe.recipeName}</h2>

          <div>
          <div className="ingredientBox">
          <h3 className="modalSubtitle">Ingredients:</h3>
          <ul className="modalList">
            {recipe.recipeIngredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
          </div>

          <div className="instructionBox">
          <h3 className="modalSubtitle">Instruction:</h3>
          <p className="modalText">{recipe.recipeInstruction}</p>
          </div>
          </div>

          <button className="modalButton" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    );
  }
}

export default MyRecipeDetailsModal;
