import { useState } from "react"
import Meals from "./components/meals/Meals"
import classes from './components/meals/Meals.module.css'
import MEALS_DATA from "./data/mealsData"
import React from "react"
import Search from "./components/search/Search"
import Cart from "./components/cart/Cart"

const App: React.FC = () => {

  const [mealsData, setMealsData] = useState(MEALS_DATA);

  const handleSearchChange = (searchValue: string) => {
    const filteredMeals = MEALS_DATA.filter(meal => meal.name.includes(searchValue));
    setMealsData(filteredMeals);
  }

  return (
    <>
      <Search onSearchChange={handleSearchChange} />
      <div className={classes.Meals}>
        <Meals mealsData={mealsData} />
      </div>
      <Cart />
    </>
  )
}

export default App