import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './components/Context/Auth'
import { ThemeContxtProvider } from './components/Context/Them.jsx'
import { ItemsContextProvider } from './components/Context/Item.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ItemsContextProvider>
        <AuthProvider>
          <ThemeContxtProvider>
          <App />
           </ThemeContxtProvider>
        </AuthProvider>
      </ItemsContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
