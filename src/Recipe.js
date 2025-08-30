import React, { Component } from "react";
import "./css/Recipe.css";

class Recipe extends Component {
  onSubmit = (e) => {
    e.preventDefault();
    this.props.openFull(this.props.recipe.idMeal);
  };

  render() {
    const { strMealThumb, strMeal, strCategory, strArea } = this.props.recipe;

    return (
      <li className="recipe-card" onClick={this.onSubmit}>
        <img src={strMealThumb} alt={strMeal} className="recipe-image" />
        <div className="recipe-info">
          <h2 className="recipe-title">{strMeal}</h2>
          {strCategory && strArea && (
            <p className="recipe-meta">{strCategory} — {strArea}</p>
          )}
          
        </div>
      </li>
    );
  }
}

export default Recipe;
