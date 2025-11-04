import { memo } from "react"
import classes from './Bar.module.css'

interface BarProps {
  totalPrice: number
}

const Bar: React.FC<BarProps> = ({ totalPrice }) => {
  return (
    <div className={classes.Bar}>
      <div className={classes.Price}>
        总金额：¥{totalPrice}
      </div>
      <button className={classes.Button}>确认订单</button>
    </div>
  )
}

export default memo(Bar)