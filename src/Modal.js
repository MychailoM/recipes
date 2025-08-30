import React, { Component } from "react";
import axios from "axios";
import "./css/Modal.css";

class Modal extends Component {
  state = {
    recipeInfo: [],
  };

  async fetchRecipeDetails(imgId) {
    try {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${imgId}`
      );
      this.setState({ recipeInfo: res.data.meals || [] });
    } catch (error) {
      console.error(error);
    }
  }

  componentDidMount() {
    this.fetchRecipeDetails(this.props.id);
  }

  componentDidUpdate(prevProps) {
    if (this.props.id !== prevProps.id) {
      this.fetchRecipeDetails(this.props.id);
    }
  }

  getIngredients(recipe) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== "") {
        ingredients.push(`${ingredient} - ${measure}`);
      }
    }
    return ingredients;
  }

  render() {
    const { recipeInfo } = this.state;
    const { onClose } = this.props;

    return (
      <>
        {recipeInfo.map((recipe) => (
          <div key={recipe.idMeal} className="modalOverflow">
            <div className="modalBox">
              <h2 className="modalTitle">{recipe.strMeal}</h2>
              <p className="modalSubtitle">{recipe.strCategory} — {recipe.strArea}</p>

              <div className="modalContent">
                <img src={recipe.strMealThumb} alt={recipe.strMeal} className="recipeImage" />

                <div className="ingredientsBox">
                  <h3 className="modalSubtitle">Інгредієнти:</h3>
                  <ul className="ingredientsList">
                    {this.getIngredients(recipe).map((item, index) => (
                      <li className="ingredientItem" key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <h3>Інструкції:</h3>
              <p>{recipe.strInstructions}</p>

              {recipe.strYoutube && (
                <div className="videoContainer">
                  <iframe
                    width="560"
                    height="315"
                    src={`https://www.youtube.com/embed/${recipe.strYoutube.split("v=")[1]}`}
                    title={recipe.strMeal}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              )}

              <button onClick={onClose} className="closeButton">Закрити</button>
            </div>
          </div>
        ))}
      </>
    );
  }
}

export default Modal;
