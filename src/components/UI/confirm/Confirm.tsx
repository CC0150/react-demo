import { memo } from "react"
import Backdrop from "../backdrop/Backdrop"
import classes from './Confirm.module.css'


interface ConfirmProps {
  onCloseClick: (e: React.MouseEvent) => void
  onDeleteClick: () => void
}

const Confirm: React.FC<ConfirmProps> = ({ onCloseClick, onDeleteClick }) => {

  const handleCloseClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onCloseClick(e)
  }

  const handleDeleteClick = () => {
    onDeleteClick()
  }

  return (
    <div>
      <Backdrop className={classes.Backdrop}>
      <div className={classes.Confirm}>
        <p className={classes.ConfirmText}>确认清空购物车吗？</p>
        <div className={classes.Buttons}>
          <button className={classes.CloseButton} onClick={handleCloseClick}>取消</button>
          <button className={classes.DeleteButton} onClick={handleDeleteClick}>确认</button>
        </div>
      </div>
      </Backdrop>
    </div>
  )
}

export default memo(Confirm)