import React, { Component } from "react";
import MyRecipeModal from "./MyRecipeModal";
import MyRecipe from "./MyRecipe";
import "./css/MyRecipeList.css"

class MyRecipeList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      myRecipes: [],  
      isOpen: false,
      inputValue: '',
    };
  }

  addNewRecipe = (recipe) => {
    const updated = [...this.state.myRecipes, recipe];
    this.setState({ myRecipes: updated, isOpen: false });
    localStorage.setItem("myRecipes", JSON.stringify(updated));
  };

  deleteRecipe = (index) => {
    const updated = this.state.myRecipes.filter((_, i) => i !== index);
    this.setState({ myRecipes: updated });
    localStorage.setItem("myRecipes", JSON.stringify(updated));
  };

  openFull = () => {
    this.setState((prevState) => ({ isOpen: !prevState.isOpen }));
  };

  componentDidMount() {
    const saved = JSON.parse(localStorage.getItem("myRecipes")) || [];
    this.setState({ myRecipes: saved });
  }

  searchRecipe=(e)=>{
    this.setState({inputValue: e.target.value})
  }



  render() {
  const { isOpen, myRecipes, inputValue } = this.state;

  const filteredRecipes = myRecipes.filter((recipe) =>
    recipe.recipeName.toLowerCase().includes(inputValue.toLowerCase())
  );

  return (
    <div className="myRecipeContainer">
      
      <div className="controlContainer">
        <button className="addRecipeBtn" onClick={this.openFull}>Add New Recipe</button>

        <h2 className="myRecipeTitle">My Recipes</h2>

        <form>
        <input
          placeholder="Search..."
          value={inputValue}
          onChange={this.searchRecipe}
          type="text"
          className="searchMyRecipe"
        />        
      </form>
      </div>

      

      <ul className="recipesList">
        {filteredRecipes.map((myRecipe, index) => (
          <MyRecipe
            key={index}
            index={index}
            myRecipe={myRecipe}
            onDelete={this.deleteRecipe}
          />
        ))}
      </ul>

      {isOpen && <MyRecipeModal onSave={this.addNewRecipe} />}
    </div>
  );
}

}

export default MyRecipeList;
