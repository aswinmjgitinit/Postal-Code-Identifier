import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './Header';
import Card from './Card';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Card />
  </StrictMode>,
)
