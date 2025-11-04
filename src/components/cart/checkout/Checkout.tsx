import { memo, useContext } from "react"
import classes from './Checkout.module.css'
import { createPortal } from "react-dom"
import { LeftOutlined } from "@ant-design/icons"
import cartContext from "@/store/cartStore"
import CheckoutItem from "./checkoutItem/CheckoutItem"
import Bar from "./bar/Bar"

interface CheckoutProps {
  onClose: () => void
}

const checkout = document.getElementById('checkout') as HTMLElement

const Checkout: React.FC<CheckoutProps> = ({ onClose }) => {

  const { totalPrice, items } = useContext(cartContext)

  return createPortal(
    <div className={classes.Checkout}>
      <div className={classes.Close} onClick={onClose}>
        <LeftOutlined />
      </div>
      <div className={classes.Content}>
        <header>
          <h2 >确认订单</h2>
        </header>
        <main>
          <div className={classes.CartItems}>
            {
              items.map(item =>
                <CheckoutItem key={item.id} meal={item} />
              )
            }
          </div>
        </main>
        <footer>
          <div className={classes.Total}>
            <div style={{ fontSize: '22rem', color: '#999' }}>总金额：</div>
            <div style={{ fontSize: '28rem', fontWeight: 'bold' }}>¥{totalPrice}</div>
          </div>
        </footer>
      </div>
      <Bar totalPrice={totalPrice} />
    </div>,
    checkout
  )
}

export default memo(Checkout)