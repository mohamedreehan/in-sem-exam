import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AddPost from './Code.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AddPost/>
  </StrictMode>,
)
