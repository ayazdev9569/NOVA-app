import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Test theme functionality
const testTheme = () => {
  console.log('Testing theme functionality...')
  
  // Check if dark class is applied
  const hasDarkClass = document.documentElement.classList.contains('dark')
  console.log('Dark class applied:', hasDarkClass)
  
  // Check localStorage
  const savedTheme = localStorage.getItem('theme')
  console.log('Saved theme:', savedTheme)
  
  // Test adding/removing dark class
  document.documentElement.classList.toggle('dark')
  setTimeout(() => {
    document.documentElement.classList.toggle('dark')
    console.log('Theme test completed')
  }, 1000)
}

// Run test after a short delay
setTimeout(testTheme, 2000)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)