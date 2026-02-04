import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Home} from './components/home.jsx'

import './styles/main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>Saludo desde React</h1>
    <Home />
  </StrictMode>,
)
