import { memo, useContext } from "react"
import classes from './Counter.module.css'
import { MinusCircleOutlined } from '@ant-design/icons';
import cartContext from "@/store/cartStore";

interface Meal {
  id: number
  name: string
  description: string
  price: number
  count: number
  image: string
}

interface CounterProps {
  meal: Meal
}


const Counter: React.FC<CounterProps> = ({ meal }) => {
  const { dispatchCart } = useContext(cartContext);

  const handleAdd = () => {
    dispatchCart({ type: 'ADD_ITEM', meal })
  }

  const handleRemove = () => {
    dispatchCart({ type: 'REMOVE_ITEM', meal })
  }

  return (
    <div className={classes.Counter}>
      {
        (meal.count && meal.count > 0) ? (
          <>
            <MinusCircleOutlined onClick={handleRemove} style={{ fontSize: '36rem' }} />
            <span className={classes.Count}>{meal.count}</span>
          </>
        ) : null
      }
      <button onClick={handleAdd} className={classes.Add}>+</button>
    </div>
  )
}

export default memo(Counter)