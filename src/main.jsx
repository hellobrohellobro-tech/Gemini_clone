import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import Contex from "./contexProvider/Contex";
createRoot(document.getElementById('root')).render(
  <Contex>
    <App />
  </Contex>,
)
