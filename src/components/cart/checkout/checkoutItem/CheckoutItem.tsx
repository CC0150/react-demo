import { memo } from "react"
import classes from './CheckoutItem.module.css'
import Counter from "@/components/UI/counter/Counter"

interface Meal {
  id: number
  name: string
  description: string
  price: number
  count: number
  image: string
}

interface CheckoutItemProps {
  meal: Meal
}

const CheckoutItem: React.FC<CheckoutItemProps> = ({ meal }) => {
  return (
    <div className={classes.CheckoutItem}>
      <div className={classes.Image}>
        <img src={meal.image} alt={meal.name} />
      </div>
      <div className={classes.Desc}>
        <h2>{meal.name}</h2>
        <div className={classes.Detail}>
          <Counter meal={meal} />
          <div style={{ fontSize: '26rem', fontWeight: 'bold' }}>¥{meal.price * meal.count}</div>
        </div>
      </div>
    </div>
  )
}

export default memo(CheckoutItem)