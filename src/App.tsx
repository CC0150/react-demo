import { useState } from "react"
import Meals from "./components/meals/Meals"
import classes from './components/meals/Meals.module.css'
import MEALS_DATA from "./data/mealsData"
import React from "react"
import cartContext from "./store/cartStore"
import Search from "./components/search/Search"
import Cart from "./components/cart/Cart"



interface CartItem {
  id: number
  name: string
  description: string
  price: number
  count: number
  image: string
}

const App: React.FC = () => {

  const [mealsData, setMealsData] = useState(MEALS_DATA);

  const [cartData, setCartData] = useState({
    items: [] as CartItem[],
    totalCount: 0,
    totalPrice: 0,
  })

  const addItem = (meal: CartItem) => {
    const newCart = { ...cartData };
    const index = newCart.items.indexOf(meal);
    if (index === -1) {
      newCart.items.push(meal);
      meal.count = 1;
    } else {
      meal.count += 1;
    }
    newCart.totalCount += 1;
    newCart.totalPrice += meal.price;
    setCartData(newCart);
  }

  const removeItem = (meal: CartItem) => {
    const newCart = { ...cartData };
    const index = newCart.items.indexOf(meal);
    meal.count -= 1;
    if (meal.count === 0) {
      newCart.items.splice(index, 1);
    }
    newCart.totalCount -= 1;
    newCart.totalPrice -= meal.price;
    setCartData(newCart);
  }

  const handleSearchChange = (searchValue: string) => {
    const filteredMeals = MEALS_DATA.filter(meal => meal.name.includes(searchValue));
    setMealsData(filteredMeals);
  }

  const clearCart = () => {
    const newCart = { ...cartData };
    newCart.items.forEach(item => {
      item.count = 0;
    })
    newCart.items = [];
    newCart.totalCount = 0;
    newCart.totalPrice = 0;
    setCartData(newCart);
  }

  return (
    <cartContext.Provider value={{
      ...cartData,
      addItem,
      removeItem,
      clearCart,
    }}>
      <Search onSearchChange={handleSearchChange} />
      <div className={classes.Meals}>
        <Meals mealsData={mealsData} />
      </div>
      <Cart />
    </cartContext.Provider>
  )
}

export default App