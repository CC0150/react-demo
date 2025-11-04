import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

//设置移动端适配
document.documentElement.style.fontSize = 100 / 750 + 'vw';

createRoot(document.getElementById('root')!).render(
    <App />
)
