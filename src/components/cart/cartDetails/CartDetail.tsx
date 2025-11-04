import { memo, useContext, useState } from "react"
import classes from './CartDetail.module.css'
import Backdrop from "@/components/UI/backdrop/Backdrop"
import { DeleteOutlined } from "@ant-design/icons"
import cartContext from "@/store/cartStore"
import Meal from "@/components/meals/meal/Meal"
import Confirm from "@/components/UI/confirm/Confirm"

const CartDetails: React.FC = () => {
  const { items, dispatchCart } = useContext(cartContext)

  const [showConfirm, setShowConfirm] = useState(false)

  const handleCloseClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowConfirm(false)
  }

  const handleDeleteClick = () => {
    dispatchCart({ type: 'CLEAR_CART' })
    setShowConfirm(false)
  }

  return (
    <Backdrop onClick={handleCloseClick}>
      {showConfirm && <Confirm onCloseClick={handleCloseClick} onDeleteClick={handleDeleteClick} />}
      <div className={classes.CartDetails} onClick={(e) => e.stopPropagation()}>
        <header>
          <h2 className={classes.Title}>购物车详情</h2>
          <div className={classes.ClearCart} onClick={() => setShowConfirm(true)}>
            <DeleteOutlined />
            <span>清空购物车</span>
          </div>
        </header>
        <div className={classes.CartItems}>
          {
            items.map(item =>
              <Meal meal={item} key={item.id} />
            )
          }
        </div>
      </div>
    </Backdrop>
  )
}

export default memo(CartDetails)