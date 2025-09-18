import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter , Routes, Route } from 'react-router';
import './index.css'
import App from './App.jsx'
import Login from "./components/login.jsx"
import Home from './components/home.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Login/>} />
    <Route path="/home" element={<Home/>} />
  </Routes>
  </BrowserRouter>
)
