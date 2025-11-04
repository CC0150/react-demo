import { useReducer, useState } from "react"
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
interface CartState {
  items: CartItem[]
  totalCount: number
  totalPrice: number
}
type CartAction =
  { type: 'ADD_ITEM'; meal: CartItem }
  | { type: 'REMOVE_ITEM'; meal: CartItem }
  | { type: 'CLEAR_CART' }

const cartReducer = (state: CartState, action: CartAction) => {
  const newCart = { ...state };
  switch (action.type) {
    case 'ADD_ITEM':
      if (newCart.items.indexOf(action.meal) === -1) {
        newCart.items.push(action.meal);
        action.meal.count = 1;
      } else {
        action.meal.count += 1;
      }
      newCart.totalCount += 1;
      newCart.totalPrice += action.meal.price;
      return newCart
    case 'REMOVE_ITEM':
      if (newCart.items.indexOf(action.meal) !== -1) {
        action.meal.count -= 1;
        if (action.meal.count === 0) {
          newCart.items.splice(newCart.items.indexOf(action.meal), 1);
        }
        newCart.totalCount -= 1;
        newCart.totalPrice -= action.meal.price;
      }
      return newCart
    case 'CLEAR_CART':
      newCart.items.forEach(item => {
        item.count = 0;
      })
      newCart.items = [];
      newCart.totalCount = 0;
      newCart.totalPrice = 0;
      return newCart
    default:
      return state
  }
}

const App: React.FC = () => {

  const [mealsData, setMealsData] = useState(MEALS_DATA);

  const [cartData, dispatchCart] = useReducer(cartReducer, {
    items: [] as CartItem[],
    totalCount: 0,
    totalPrice: 0,
  })

  const handleSearchChange = (searchValue: string) => {
    const filteredMeals = MEALS_DATA.filter(meal => meal.name.includes(searchValue));
    setMealsData(filteredMeals);
  }

  return (
    <cartContext.Provider value={{
      ...cartData,
      dispatchCart,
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