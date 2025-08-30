import React, { Component } from "react";
import RecipesList from "./RecipesList";
import Sidebar from "./Sidebar";
import MyRecipeList from "./MyRecipeList";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      window: false,
    };
  }

  changeWindow = () => {
    this.setState((prevState) => ({ window: !prevState.window }));
  };

  render() {
    const {window} = this.state
    return (
      <div className="container">
        <Sidebar 
          window={this.state.window} 
          onChange={this.changeWindow} 
        />
        {window === true? <MyRecipeList /> : <RecipesList />}

        
      </div>
    );
  }
}

export default App;