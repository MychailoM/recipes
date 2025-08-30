import axios from "axios";
import React, { Component } from "react";
import Recipe from "./Recipe";
import Modal from "./Modal";
import Loader from "./Loader";
import "./css/RecipesList.css";

class RecipesList extends Component {
  state = {
    recipeArr: [],
    mealName: "",
    id: null,
    isOpen: false,
    count: 20,
    isLoading: false,
    searchInput: "",
  };

  fetchRandomRecipes = async (count) => {
    const promises = Array.from({ length: count }, () =>
      axios.get("https://www.themealdb.com/api/json/v1/1/random.php")
    );
    const results = await Promise.all(promises);
    return results.map((r) => r.data.meals[0]);
  };

  fetchRecipes = async (keyword) => {
    this.setState({ isLoading: true });
    let recipes = [];
    try {
      if (!keyword) {
        recipes = await this.fetchRandomRecipes(this.state.count);
      } else {
        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`
        );
        recipes = (res.data.meals || []).filter(r =>
          r.strMeal.toLowerCase().includes(keyword.toLowerCase())
        );
      }
      this.setState({ recipeArr: recipes });
    } finally {
      this.setState({ isLoading: false });
    }
  };

  componentDidMount() {
    this.fetchRecipes(this.state.mealName);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.mealName !== this.state.mealName) {
      this.fetchRecipes(this.state.mealName);
    }
    if (!prevState.isOpen && this.state.isOpen) {
      document.body.style.overflow = "hidden";
    } else if (prevState.isOpen && !this.state.isOpen) {
      document.body.style.overflow = "auto";
    }
  }

  openFull = (id) => {
    this.setState({ id, isOpen: true });
  };

  onClose = () => {
    this.setState({ id: null, isOpen: false });
  };

  addCount = (e) => {
    e.preventDefault();
    this.setState(
      (prevState) => ({ count: prevState.count + 20 }),
      () => this.fetchRecipes("")
    );
  };

  handleInputChange = (e) => {
    this.setState({ searchInput: e.target.value });
  };

  handleSearch = (e) => {
    e.preventDefault();
    this.setState({ mealName: this.state.searchInput, count: 20 });
  };

  render() {
    const { recipeArr, id, isOpen, isLoading, searchInput, mealName } = this.state;
    return (
      <div className="list-container">
        <form onSubmit={this.handleSearch} className="searchForm">
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchInput}
            onChange={this.handleInputChange}
            className="searchInput"
          />
          <button type="submit" className="searchButton">Search</button>
        </form>

        <ul className="recipeList">
          {recipeArr.map((recipe) => (
            <Recipe openFull={this.openFull} key={recipe.idMeal} recipe={recipe} />
          ))}
        </ul>

        {!mealName && (
          <button onClick={this.addCount} className="loadMoreButton">Load More</button>
        )}

        {isOpen && id && <Modal id={id} onClose={this.onClose} />}
        {isLoading && <Loader />}
      </div>
    );
  }
}

export default RecipesList;
