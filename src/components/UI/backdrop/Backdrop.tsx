import { memo } from "react"
import classes from './Backdrop.module.css'
import { createPortal } from "react-dom"

interface BackdropProps {
  children?: React.ReactNode
  className?: string
  onClick?: (e: React.MouseEvent) => void
}

const backdrop = document.getElementById('backdrop') as HTMLElement

const Backdrop: React.FC<BackdropProps> = ({ className, children, onClick }) => {
  return createPortal(
    <div className={`${classes.Backdrop} ${className}`} onClick={onClick}>
      {children}
    </div>,
    backdrop)
}

export default memo(Backdrop)