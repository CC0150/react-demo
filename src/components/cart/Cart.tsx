import { memo, useContext, useState } from "react"
import classes from './Cart.module.css'
import cartContext from "@/store/cartStore"
import CartDetails from "./cartDetails/CartDetail"
import Checkout from "./checkout/Checkout"

const Cart: React.FC = () => {
  const { totalCount, totalPrice } = useContext(cartContext);

  const [ShowDetails, setShowDetails] = useState(false)
  const [ShowCheckout, setShowCheckout] = useState(false)

  const handleDetailsClick = () => {
    if (totalCount === 0) {
      return
    }
    setShowDetails(preState => !preState)
  }

  const handleCheckoutClick = () => {
    if (totalCount === 0) {
      return
    }
    setShowCheckout(true)
  }

  const handleCloseCheckoutClick = () => {
    setShowCheckout(false)
  }

  return (
    <div className={classes.Cart} onClick={handleDetailsClick}>
      {/* 引入结算弹窗 */}
      {ShowCheckout && <Checkout onClose={handleCloseCheckoutClick} />}
      {/* 引入购物车详情 */}
      {ShowDetails && totalCount > 0 ? <CartDetails /> : null}
      <div className={classes.Icon}>
        <img src="/src/assets/images/bag.png" alt="" />
        {totalCount > 0 ? <span className={classes.TotalCount}>{totalCount}</span> : null}
      </div>
      {totalCount > 0 ? <div className={classes.TotalPrice}>
        ${totalPrice}
      </div> : <p className={classes.NoMeal}>未选购商品</p>}
      <button onClick={handleCheckoutClick} className={totalCount > 0 ? classes.Checkout : classes.Checkout + ' ' + classes.Disabled}>去结算</button>
    </div>
  )
}

export default memo(Cart)