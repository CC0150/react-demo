import { memo } from "react"
import classes from './Meal.module.css'
import Counter from "@/components/UI/counter/Counter"

interface Meal {
  id: number
  name: string
  description: string
  price: number
  count: number
  image: string
}

interface MealProps {
  meal: Meal,
  noDesc?: boolean
}

const Meal: React.FC<MealProps> = ({ meal }) => {
  const { name, description, price, image } = meal;
  return (
    <div className={classes.Meal}>
      <div className={classes.ImageBox}>
        <img src={image} alt={name} />
      </div>
      <div className={classes.Content}>
        <h2 style={{ fontSize: '36rem', fontWeight: 'normal' }}>{name}</h2>
        <p className={classes.Description}>{description}</p>
        <div className={classes.PriceAndCount}>
          <span className={classes.Price}>${price}</span>
          <Counter meal={meal} />
        </div>
      </div>
    </div>
  )
}

export default memo(Meal)