import { memo } from "react"
import Meal from "./meal/Meal"

interface MealsProps {
  mealsData: Array<{
    id: number
    name: string
    description: string
    price: number
    count: number
    image: string
  }>
}

const Meals: React.FC<MealsProps> = ({ mealsData }) => {
  return (
    <div>
      {mealsData.map((meal) => (
        <Meal 
          key={meal.id}
          meal={meal}
        />
      ))}
    </div>
  )
}

export default memo(Meals)