import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* wrap my application to enable routing */}
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            backgroundColor: "#1b2452",
            color: "#ffffff",
            fontSize: "0.8rem",
            whiteSpace: "nowrap",
            maxWidth: "none"
          },
          success: {
            duration: 6000
          }
        }}
      />
    </BrowserRouter>
  </StrictMode>,
)

// toast tutorial: https://youtu.be/-ol2fideNwU