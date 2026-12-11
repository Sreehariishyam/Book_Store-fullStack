import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId='249489411807-vfj5da7p6vie11o8slco31k6p1a4t38g.apps.googleusercontent.com'><App /></GoogleOAuthProvider>
    </BrowserRouter>   
  </StrictMode>,
)
