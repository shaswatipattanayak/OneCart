// This is where you wrap the entire app in
//  a BrowserRouter so your links work.


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthContext from './context/AuthContext.jsx'
import AdminContext from './context/AdminContext.jsx'

createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <AuthContext>
      <AdminContext>
        <App />
      </AdminContext>

    </AuthContext>

  </BrowserRouter>

)
